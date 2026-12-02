"use server";

import { revalidatePath } from "next/cache";

import { requireStaff } from "@/lib/admin/auth";
import { audit } from "@/lib/admin/audit";
import { canManagePricing } from "@/lib/admin/roles";
import {
  STRIPE_MODE_SETTING,
  getStripeMode,
  stripeKeysFor,
  type StripeMode,
} from "@/lib/sales/stripe-mode";
import { salesDb } from "@/lib/supabase/admin";

/**
 * Switching which Stripe account the site charges.
 *
 * Owner only, not finance. A manager can read every payment the business
 * has taken, but turning real card charges on and off is the same class
 * of decision as setting a price, so it sits behind the same gate.
 *
 * The move in each direction fails differently, so both are checked
 * before anything is written:
 *
 *   to live   with no usable live keys takes the checkout down, because
 *             `isStripeConfigured` goes false and every customer sees
 *             "payments aren't configured yet".
 *   to test   on a site already taking money stops it taking money, and
 *             nothing about the page says so. That one is the quiet
 *             failure, so the caller has to have seen a warning.
 */

export type ModeResult = { ok: true; mode: StripeMode } | { ok: false; error: string };

export async function setStripeMode(next: string): Promise<ModeResult> {
  const session = await requireStaff();

  if (!canManagePricing(session.role)) {
    return { ok: false, error: "Only the owner can change which Stripe account the site charges." };
  }

  if (next !== "test" && next !== "live") {
    return { ok: false, error: "Mode must be test or live." };
  }

  const mode: StripeMode = next;
  const current = await getStripeMode();
  if (mode === current) return { ok: true, mode };

  // Refuse to switch to a mode that cannot take a payment. Writing the
  // setting first and discovering it afterwards means a dead checkout.
  const keys = stripeKeysFor(mode);
  if (keys.mismatch) {
    return { ok: false, error: `${keys.mismatch} Fix the environment variables first.` };
  }
  if (!keys.secretKey || !keys.publishableKey) {
    return {
      ok: false,
      error: `No ${mode} keys are set. Add STRIPE_SECRET_KEY_${mode.toUpperCase()} and STRIPE_PUBLISHABLE_KEY_${mode.toUpperCase()} in Vercel and redeploy, then switch.`,
    };
  }
  if (!keys.webhookSecret) {
    return {
      ok: false,
      error: `STRIPE_WEBHOOK_SECRET_${mode.toUpperCase()} is not set. Without it the webhook cannot verify ${mode} events, and a customer would pay without their hours being granted.`,
    };
  }

  const { error } = await salesDb()
    .from("settings")
    .update({ value: mode, updated_by: session.userId })
    .eq("key", STRIPE_MODE_SETTING);

  if (error) return { ok: false, error: error.message };

  await audit({
    actorId: session.userId,
    actorEmail: session.email,
    action: "stripe.mode_changed",
    entity: "setting",
    entityId: STRIPE_MODE_SETTING,
    before: { mode: current },
    after: { mode },
  });

  // The checkout reads the mode per request, so nothing needs a deploy,
  // but the admin's own cached pages should stop showing the old one.
  revalidatePath("/admin/settings");
  revalidatePath("/checkout/hours");

  return { ok: true, mode };
}
