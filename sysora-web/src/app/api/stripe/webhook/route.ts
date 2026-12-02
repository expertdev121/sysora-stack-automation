import { NextResponse } from "next/server";
import Stripe from "stripe";

import { markRequestPaid } from "@/lib/sales/payments";
import { getStripeMode, stripeKeysFor } from "@/lib/sales/stripe-mode";
import { ownRequestId } from "@/lib/sales/webhook-scope";
import { salesDb } from "@/lib/supabase/admin";

/**
 * Stripe webhook.
 *
 * Every event about one of our orders is written to sales.webhook_events
 * first. That table is unique on (provider, event_id), so a replayed
 * event is a no-op instead of a double-processed payment.
 *
 * An event about somebody else's order is acknowledged and dropped
 * without being recorded. See webhook-scope.ts for how that is decided
 * and why it has to be: the live account is shared with another
 * business. There is nothing to be idempotent about in an event we never
 * act on, so nothing is lost by not storing it.
 *
 * The signature is checked against the active mode's signing secret
 * first and the other mode's second. Both are real cryptographic
 * checks, so accepting either is not a weakening: it is what stops a
 * payment going unrecorded when an event is already in flight as the
 * mode is flipped. An event signed by neither account is still
 * rejected.
 */

export async function POST(request: Request) {
  const active = await getStripeMode();
  const other = active === "live" ? "test" : "live";
  const candidates = [stripeKeysFor(active), stripeKeysFor(other)].filter(
    (keys) => keys.secretKey && keys.webhookSecret && !keys.mismatch,
  );

  if (candidates.length === 0) {
    return NextResponse.json({ error: "Stripe is not configured." }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  }

  const body = await request.text();

  let event: Stripe.Event | null = null;
  let signedBy: string | null = null;
  let stripe: Stripe | null = null;
  for (const keys of candidates) {
    const client = new Stripe(keys.secretKey!);
    try {
      event = client.webhooks.constructEvent(body, signature, keys.webhookSecret!);
      signedBy = keys.mode;
      stripe = client;
      break;
    } catch {
      // Try the other account before giving up.
    }
  }

  if (!event || !stripe) {
    console.error("[stripe webhook] signature matched no configured account");
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  // Worth a line: an event from the account the site is not currently
  // using is either a mode flip mid-flight or keys pointed at the wrong
  // place, and both are things to know about.
  if (signedBy !== active) {
    console.warn(
      `[stripe webhook] ${event.type} was signed by the ${signedBy} account while the site is in ${active} mode`,
    );
  }

  // Not one of ours. 200 so Stripe counts it delivered and stops
  // retrying, and no row, so another company's payment data does not
  // accumulate here.
  if (!ownRequestId(event)) {
    return NextResponse.json({ received: true, ignored: "not this site's order" });
  }

  const db = salesDb();

  // Claim the event. A duplicate insert means we've already seen it.
  const { error: insertError } = await db.from("webhook_events").insert({
    provider: "stripe",
    event_id: event.id,
    event_type: event.type,
    payload: event as unknown as Record<string, unknown>,
  });

  if (insertError) {
    if (insertError.code === "23505") {
      return NextResponse.json({ received: true, duplicate: true });
    }
    console.error("[stripe webhook] could not record event", insertError);
    return NextResponse.json({ error: "Could not record event." }, { status: 500 });
  }

  try {
    switch (event.type) {
      case "payment_intent.succeeded": {
        const intent = event.data.object;
        const requestId = intent.metadata?.request_id;
        if (requestId) {
          const charge = intent.latest_charge as string | Stripe.Charge | null;
          const details =
            typeof charge === "string" ? await stripe.charges.retrieve(charge) : charge;

          await markRequestPaid({
            requestId,
            intentId: intent.id,
            chargeId: details?.id ?? null,
            cardBrand: details?.payment_method_details?.card?.brand ?? null,
            cardLast4: details?.payment_method_details?.card?.last4 ?? null,
            receiptUrl: details?.receipt_url ?? null,
          });
        }
        break;
      }

      case "payment_intent.payment_failed": {
        const intent = event.data.object;
        await db
          .from("payments")
          .update({
            status: "failed",
            failure_code: intent.last_payment_error?.code ?? null,
            failure_message: intent.last_payment_error?.message ?? null,
          })
          .eq("provider_intent_id", intent.id);
        break;
      }

      case "charge.refunded": {
        const charge = event.data.object;
        await db
          .from("payments")
          .update({
            status: charge.amount_refunded >= charge.amount ? "refunded" : "partially_refunded",
            amount_refunded: charge.amount_refunded,
            refunded_at: new Date().toISOString(),
          })
          .eq("provider_charge_id", charge.id);
        break;
      }

      default:
        break;
    }

    await db
      .from("webhook_events")
      .update({ processed_at: new Date().toISOString() })
      .eq("provider", "stripe")
      .eq("event_id", event.id);

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[stripe webhook] handler failed", event.type, error);

    await db
      .from("webhook_events")
      .update({
        error: error instanceof Error ? error.message : String(error),
        attempts: 1,
      })
      .eq("provider", "stripe")
      .eq("event_id", event.id);

    // 500 tells Stripe to retry.
    return NextResponse.json({ error: "Handler failed." }, { status: 500 });
  }
}
