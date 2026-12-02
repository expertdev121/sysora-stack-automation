import "server-only";

import { salesDb } from "@/lib/supabase/admin";

/**
 * Which Stripe account the site is taking money through.
 *
 * The choice lives in `sales.settings`, so it can be flipped from the
 * admin without a deploy. The keys do not: a secret key in a database
 * row is a secret key in every backup, every query log and every
 * replica, so both pairs stay in the environment and this module only
 * decides which pair to read.
 *
 * That works because nothing in the browser bundle reads a Stripe key.
 * The publishable key reaches the card form through `PaymentSession`,
 * built on the server for each request, so changing the mode changes
 * which account the form talks to on the next page load. There is no
 * rebuild involved.
 *
 * Two pairs are supported:
 *
 *   STRIPE_SECRET_KEY_TEST / STRIPE_PUBLISHABLE_KEY_TEST / STRIPE_WEBHOOK_SECRET_TEST
 *   STRIPE_SECRET_KEY_LIVE / STRIPE_PUBLISHABLE_KEY_LIVE / STRIPE_WEBHOOK_SECRET_LIVE
 *
 * and the original unsuffixed names are read as a fallback for whichever
 * mode has no pair of its own, so a deployment that has only ever had one
 * set of keys keeps working untouched.
 */

export type StripeMode = "test" | "live";

export const STRIPE_MODE_SETTING = "stripe_mode";

/** The mode a deployment falls back to. Test, so a misconfiguration cannot charge anyone. */
const DEFAULT_MODE: StripeMode = "test";

export type StripeKeys = {
  mode: StripeMode;
  secretKey: string | null;
  publishableKey: string | null;
  webhookSecret: string | null;
  /** True when the keys came from the unsuffixed fallback names. */
  fromFallback: boolean;
  /**
   * Set when a key's own prefix contradicts the mode it is filed under,
   * which is the one mistake that must never be acted on: a live secret
   * key sitting in the test slot would take real money from a test.
   */
  mismatch: string | null;
};

function env(name: string): string | null {
  return process.env[name]?.trim() || null;
}

/**
 * Stripe keys say which account they belong to in their own prefix, so
 * the claim can be checked rather than trusted. A key with no recognised
 * prefix is left alone: Stripe has added prefixes before.
 */
function prefixMismatch(mode: StripeMode, secret: string | null, publishable: string | null): string | null {
  const wrong: string[] = [];
  const other = mode === "live" ? "test" : "live";

  if (secret?.startsWith(`sk_${other}_`) || secret?.startsWith(`rk_${other}_`)) {
    wrong.push("secret key");
  }
  if (publishable?.startsWith(`pk_${other}_`)) {
    wrong.push("publishable key");
  }

  if (wrong.length === 0) return null;
  return `The ${wrong.join(" and the ")} filed under ${mode} ${wrong.length === 1 ? "is" : "are"} a ${other} key.`;
}

/** The keys for one mode, whether or not it is the active one. */
export function stripeKeysFor(mode: StripeMode): StripeKeys {
  const suffix = mode.toUpperCase();

  let secretKey = env(`STRIPE_SECRET_KEY_${suffix}`);
  let publishableKey = env(`STRIPE_PUBLISHABLE_KEY_${suffix}`);
  let webhookSecret = env(`STRIPE_WEBHOOK_SECRET_${suffix}`);
  let fromFallback = false;

  // Nothing filed under this mode: fall back to the original names, so a
  // deployment that predates the toggle behaves exactly as it did.
  if (!secretKey && !publishableKey) {
    secretKey = env("STRIPE_SECRET_KEY");
    publishableKey = env("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY");
    webhookSecret = env("STRIPE_WEBHOOK_SECRET");
    fromFallback = secretKey !== null || publishableKey !== null;
  }

  return {
    mode,
    secretKey,
    publishableKey,
    webhookSecret,
    fromFallback,
    mismatch: prefixMismatch(mode, secretKey, publishableKey),
  };
}

/**
 * The mode the site is in right now.
 *
 * Anything unreadable or unrecognised reads as test. A settings table
 * that cannot be reached should stop the site taking real money, not
 * start it.
 */
export async function getStripeMode(): Promise<StripeMode> {
  try {
    const { data } = await salesDb()
      .from("settings")
      .select("value")
      .eq("key", STRIPE_MODE_SETTING)
      .maybeSingle();

    return data?.value === "live" ? "live" : DEFAULT_MODE;
  } catch {
    return DEFAULT_MODE;
  }
}

/**
 * The keys to use for this request.
 *
 * A mismatched pair returns no keys at all rather than the wrong ones.
 * The caller then reports payments as unconfigured, which is a visible
 * failure, where charging the wrong account is an invisible one.
 */
export async function activeStripeKeys(): Promise<StripeKeys> {
  const keys = stripeKeysFor(await getStripeMode());

  if (keys.mismatch) {
    console.error(`[stripe-mode] ${keys.mismatch} Refusing to use them.`);
    return { ...keys, secretKey: null, publishableKey: null, webhookSecret: null };
  }

  return keys;
}

/**
 * What the settings page shows. Only ever the last four characters of a
 * publishable key, which is not a secret, and never any part of a secret
 * key or a signing secret.
 */
export type StripeModeStatus = {
  mode: StripeMode;
  active: boolean;
  configured: boolean;
  fromFallback: boolean;
  mismatch: string | null;
  /** e.g. "pk_live_…FSHkH". Absent when no publishable key is set. */
  publishableHint: string | null;
  hasWebhookSecret: boolean;
};

export async function stripeModeStatuses(): Promise<StripeModeStatus[]> {
  const active = await getStripeMode();

  return (["test", "live"] as const).map((mode) => {
    const keys = stripeKeysFor(mode);
    const pk = keys.publishableKey;

    return {
      mode,
      active: mode === active,
      configured: Boolean(keys.secretKey && pk),
      fromFallback: keys.fromFallback,
      mismatch: keys.mismatch,
      publishableHint: pk ? `${pk.slice(0, pk.indexOf("_", 3) + 1)}…${pk.slice(-5)}` : null,
      hasWebhookSecret: Boolean(keys.webhookSecret),
    };
  });
}
