"use client";

import { useState, useTransition } from "react";

import { Card, CardHeader } from "@/components/admin/ui";
import { Button } from "@/components/ui/Button";
import { setStripeMode, type ModeResult } from "@/lib/admin/stripe-mode-actions";
import type { StripeModeStatus } from "@/lib/sales/stripe-mode";

/**
 * Which Stripe account the checkout charges.
 *
 * Both directions are confirmed, because both are easy to do by accident
 * and neither announces itself on the public site. Going live starts
 * taking real money from real cards; going back to test silently stops
 * taking any.
 */
export function StripeModeSettings({
  statuses,
  canChange,
}: {
  statuses: StripeModeStatus[];
  canChange: boolean;
}) {
  const [pending, start] = useTransition();
  const [result, setResult] = useState<ModeResult | null>(null);
  const [confirming, setConfirming] = useState<"test" | "live" | null>(null);

  const active = statuses.find((s) => s.active);
  const target = statuses.find((s) => s.mode === confirming);

  const apply = (mode: "test" | "live") =>
    start(async () => {
      setResult(null);
      setConfirming(null);
      setResult(await setStripeMode(mode));
    });

  return (
    <Card>
      <CardHeader
        title="Stripe mode"
        hint={active ? `${active.mode} is active` : "unknown"}
      />

      <div className="flex flex-col gap-4 px-6 py-5">
        <p className="m-0 max-w-[70ch] text-[12.5px] leading-[1.6] text-[var(--ink-300)]">
          Which Stripe account the card form talks to. The keys stay in the environment, in
          Vercel; this only chooses which pair the site reads, and it takes effect on the next
          page load with no deploy.
        </p>

        {statuses.map((status) => (
          <div
            key={status.mode}
            className={
              "flex flex-wrap items-center justify-between gap-3 rounded-[12px] border-[1.5px] px-4 py-3 " +
              (status.active
                ? "border-[var(--accent)] bg-[var(--mint-50)]"
                : "border-[var(--border-faint)]")
            }
          >
            <span className="flex flex-col gap-[3px]">
              <span className="text-[14px] font-bold text-[var(--ink-900)]">
                {status.mode === "live" ? "Live" : "Test"}
                {status.active && (
                  <span className="ml-2 text-[12px] font-semibold text-[var(--accent-strong)]">
                    active
                  </span>
                )}
              </span>
              <span className="font-mono text-[12px] text-[var(--ink-400)]">
                {status.publishableHint ?? "no publishable key set"}
                {status.fromFallback && " (from the unsuffixed key names)"}
              </span>
              {!status.configured && (
                <span className="text-[12px] font-semibold text-[#C2410C]">
                  No usable keys. The checkout cannot take a payment in this mode.
                </span>
              )}
              {status.configured && !status.hasWebhookSecret && (
                <span className="text-[12px] font-semibold text-[#C2410C]">
                  No signing secret. A customer could pay without their hours being granted.
                </span>
              )}
              {status.mismatch && (
                <span className="text-[12px] font-semibold text-[#C2410C]">{status.mismatch}</span>
              )}
            </span>

            {!status.active && canChange && (
              <Button
                size="sm"
                variant="ghost"
                disabled={pending || !status.configured}
                onClick={() => {
                  setResult(null);
                  setConfirming(status.mode);
                }}
              >
                Switch to {status.mode}
              </Button>
            )}
          </div>
        ))}

        {confirming && target && (
          <div className="flex flex-col gap-3 rounded-[12px] border-[1.5px] border-[#F0C070] bg-[#FFF8EE] px-4 py-3">
            <p className="m-0 text-[13px] leading-[1.6] text-[#8A4B08]">
              {confirming === "live" ? (
                <>
                  <strong>This starts charging real cards.</strong> Every checkout from now on bills
                  the live account {target.publishableHint}. Make sure the live webhook endpoint is
                  registered in Stripe and pointing at{" "}
                  <code className="font-mono">/api/stripe/webhook</code>, or customers will pay and
                  get no hours.
                </>
              ) : (
                <>
                  <strong>This stops the site taking real money.</strong> Nothing on the public page
                  changes, so anyone buying will complete a checkout that charges a test card and
                  nothing will reach your bank.
                </>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm" disabled={pending} onClick={() => apply(confirming)}>
                {pending ? "Switching…" : `Yes, switch to ${confirming}`}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                disabled={pending}
                onClick={() => setConfirming(null)}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {result?.ok === true && (
          <p role="status" className="m-0 text-[13px] text-[var(--accent-strong)]">
            Now in {result.mode} mode. Reload the checkout to see it.
          </p>
        )}
        {result?.ok === false && (
          <p role="alert" className="m-0 text-[13px] text-[#C2410C]">
            {result.error}
          </p>
        )}

        {!canChange && (
          <p className="m-0 text-[12.5px] text-[var(--ink-300)]">
            Only the owner can change this.
          </p>
        )}
      </div>
    </Card>
  );
}
