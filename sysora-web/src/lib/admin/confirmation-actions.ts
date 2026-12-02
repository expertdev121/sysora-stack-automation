"use server";

import { revalidatePath } from "next/cache";

import { requireFinance } from "@/lib/admin/auth";
import { audit } from "@/lib/admin/audit";
import { sendPaymentConfirmation } from "@/lib/sales/confirmation";
import { salesDb } from "@/lib/supabase/admin";

/**
 * Sending a paid order's confirmation again.
 *
 * Neither ordinary path can do this. `reconcilePayment` returns early on
 * anything that already has `paid_at`, so reopening the confirmation page
 * does nothing, and the Stripe webhook only fires once. Before this
 * existed, a confirmation that failed to send could only be recovered by
 * running a script against the production database, which is how
 * SYS-001016 was recovered on 2 December 2026.
 *
 * It deliberately clears `confirmation_notified_at` so that
 * `sendPaymentConfirmation` can claim the row again. That is the one
 * place in the codebase allowed to undo that claim: everywhere else it is
 * the lock that stops a customer being thanked twice for one payment.
 * Clearing it here is an explicit instruction from a person who can see
 * the order, recorded in the audit log, rather than a race.
 *
 * The payload, the hook and the claim all come from
 * `sendPaymentConfirmation` itself, so a resent email is the same email,
 * built the same way. Nothing about it is reimplemented here.
 */

export type ResendResult =
  | { ok: true; alreadySent: boolean }
  | { ok: false; error: string };

export async function resendConfirmation(reference: string): Promise<ResendResult> {
  const session = await requireFinance();

  const db = salesDb();

  const { data: request } = await db
    .from("requests")
    .select("id, reference, status, paid_at, confirmation_notified_at, customer_id")
    .eq("reference", reference)
    .maybeSingle();

  if (!request) return { ok: false, error: "No order with that reference." };
  if (request.status !== "paid" || !request.paid_at) {
    return {
      ok: false,
      error: "This order is not paid, so there is no confirmation to send.",
    };
  }

  // Advisory only: the hook is chosen inside sendPaymentConfirmation, from
  // whether the customer already has a portal account. Reading the same
  // thing here, without the account-creating side effect, turns the
  // commonest failure into a sentence that names the hook to fix rather
  // than a generic "it did not send".
  const { data: account } = await db
    .from("users")
    .select("id")
    .eq("customer_id", request.customer_id)
    .maybeSingle();

  const expected = account ? "hours_topped_up" : "payment_confirmation";
  const { data: hook } = await db
    .from("webhooks")
    .select("label, url")
    .eq("key", expected)
    .maybeSingle();

  if (!hook?.url) {
    return {
      ok: false,
      error: `The "${hook?.label ?? expected}" webhook has no URL, so this email has nowhere to go. Add one in Settings, then try again.`,
    };
  }

  const alreadySent = Boolean(request.confirmation_notified_at);

  // Hand the claim back so the send can take it. On failure
  // sendPaymentConfirmation releases it again by itself.
  if (alreadySent) {
    await db
      .from("requests")
      .update({ confirmation_notified_at: null })
      .eq("id", request.id);
  }

  const sent = await sendPaymentConfirmation(request.id);

  if (!sent) {
    revalidatePath(`/admin/requests/${reference}`);
    return {
      ok: false,
      error:
        "GoHighLevel did not accept it. The order is unchanged and can be tried again. The server log has the status it answered with.",
    };
  }

  await audit({
    actorId: session.userId,
    actorEmail: session.email,
    action: "confirmation.resent",
    entity: "request",
    entityId: request.reference,
    after: { hook: expected, resent_over_existing: alreadySent },
  });

  revalidatePath(`/admin/requests/${reference}`);
  return { ok: true, alreadySent };
}
