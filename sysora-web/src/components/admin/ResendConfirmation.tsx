"use client";

import { useState, useTransition } from "react";

import { Button } from "@/components/ui/Button";
import { resendConfirmation, type ResendResult } from "@/lib/admin/confirmation-actions";

/**
 * Sends a paid order's confirmation email again.
 *
 * Two states worth telling apart, because they mean opposite things. An
 * order with no `confirmation_notified_at` never had its email go out at
 * all, and the button is the fix. An order that has one is being sent a
 * duplicate on purpose, so the button says so and asks once.
 */
export function ResendConfirmation({
  reference,
  notifiedAt,
}: {
  reference: string;
  notifiedAt: string | null;
}) {
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<ResendResult | null>(null);
  const [confirming, setConfirming] = useState(false);

  const sentBefore = Boolean(notifiedAt);
  const when = notifiedAt
    ? new Date(notifiedAt).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : null;

  const send = () =>
    startTransition(async () => {
      setResult(null);
      setConfirming(false);
      setResult(await resendConfirmation(reference));
    });

  return (
    <div className="flex flex-col gap-3 px-6 py-5 border-t-[1.5px] border-[var(--border-faint)]">
      <p className="m-0 text-[12.5px] font-semibold" style={{ color: sentBefore ? "var(--accent-strong)" : "#C2410C" }}>
        {sentBefore
          ? `Confirmation sent ${when}.`
          : "No confirmation has gone out for this order."}
      </p>

      {!sentBefore && (
        <p className="m-0 text-[12.5px] leading-[1.6] text-[var(--ink-300)]">
          The customer paid and was never told. This sends the same email the order would have
          sent at the time, with the rate and expiry as they stand now.
        </p>
      )}

      {result?.ok === true && (
        <p role="status" className="m-0 text-[13px] text-[var(--accent-strong)]">
          {result.alreadySent
            ? "Sent again. The customer now has two copies."
            : "Sent. GoHighLevel accepted it."}
        </p>
      )}
      {result?.ok === false && (
        <p role="alert" className="m-0 text-[13px] text-[#C2410C]">
          {result.error}
        </p>
      )}

      {confirming ? (
        <div className="flex flex-wrap items-center gap-3">
          <p className="m-0 text-[13px] text-[var(--ink-500)]">
            This customer already has the email. Send a second copy?
          </p>
          <Button size="sm" disabled={pending} onClick={send}>
            {pending ? "Sending…" : "Yes, send again"}
          </Button>
          <Button size="sm" variant="ghost" disabled={pending} onClick={() => setConfirming(false)}>
            Cancel
          </Button>
        </div>
      ) : (
        <div>
          <Button
            size="sm"
            variant={sentBefore ? "ghost" : "primary"}
            disabled={pending}
            onClick={() => (sentBefore ? setConfirming(true) : send())}
          >
            {pending ? "Sending…" : sentBefore ? "Send it again" : "Send the confirmation"}
          </Button>
        </div>
      )}
    </div>
  );
}
