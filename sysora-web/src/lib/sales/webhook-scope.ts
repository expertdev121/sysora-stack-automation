/**
 * Whether a Stripe event is about an order this site created.
 *
 * The live Stripe account is shared with another business, so most
 * events arriving at the webhook are not ours. The handler already
 * ignored them for processing, because each branch keys off a request or
 * a charge it will not find, but the event was recorded first and that
 * put another company's customer payments, with full Stripe payloads,
 * into this database. Nothing here needs them and nobody should be
 * storing them, so they are dropped before the insert instead.
 *
 * One field answers it for every event the handler acts on. Each
 * PaymentIntent this site creates carries `request_id` in its metadata,
 * and Stripe copies a PaymentIntent's metadata onto the charge it
 * produces, so a `charge.refunded` event for one of our charges carries
 * it too. Checked against a real charge rather than assumed: ch_3UiFvm…
 * from SYS-001020 has the same three metadata keys as its intent.
 *
 * A payment taken by hand in the Stripe dashboard has no `request_id`
 * and so reads as not ours, which is correct. This site has no record of
 * such a payment and nothing to reconcile it against.
 */

/** The order id in an event's metadata, or null when it is not ours. */
export function ownRequestId(event: { data?: { object?: unknown } | null }): string | null {
  const object = event.data?.object;
  if (!object || typeof object !== "object") return null;

  const { metadata } = object as { metadata?: unknown };
  if (!metadata || typeof metadata !== "object") return null;

  const requestId = (metadata as Record<string, unknown>).request_id;
  if (typeof requestId !== "string") return null;

  const trimmed = requestId.trim();
  return trimmed === "" ? null : trimmed;
}
