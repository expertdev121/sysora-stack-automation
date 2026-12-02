import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { stripeKeysFor } from "@/lib/sales/stripe-mode";

/**
 * Which Stripe account the site charges.
 *
 * This is the only logic on the site where being wrong means money moves
 * from the wrong account, or does not move at all while the page says it
 * did. The pairing rules are therefore pinned here rather than left to
 * read correctly.
 */

const KEYS = [
  "STRIPE_SECRET_KEY",
  "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY",
  "STRIPE_WEBHOOK_SECRET",
  "STRIPE_SECRET_KEY_TEST",
  "STRIPE_PUBLISHABLE_KEY_TEST",
  "STRIPE_WEBHOOK_SECRET_TEST",
  "STRIPE_SECRET_KEY_LIVE",
  "STRIPE_PUBLISHABLE_KEY_LIVE",
  "STRIPE_WEBHOOK_SECRET_LIVE",
] as const;

const saved: Record<string, string | undefined> = {};

beforeEach(() => {
  for (const key of KEYS) {
    saved[key] = process.env[key];
    delete process.env[key];
  }
});

afterEach(() => {
  for (const key of KEYS) {
    if (saved[key] === undefined) delete process.env[key];
    else process.env[key] = saved[key];
  }
});

describe("the keys for a mode", () => {
  it("prefers the pair filed under that mode", () => {
    process.env.STRIPE_SECRET_KEY_LIVE = "sk_live_aaa";
    process.env.STRIPE_PUBLISHABLE_KEY_LIVE = "pk_live_bbb";
    process.env.STRIPE_WEBHOOK_SECRET_LIVE = "whsec_live";
    process.env.STRIPE_SECRET_KEY = "sk_test_zzz";

    const keys = stripeKeysFor("live");
    expect(keys.secretKey).toBe("sk_live_aaa");
    expect(keys.publishableKey).toBe("pk_live_bbb");
    expect(keys.webhookSecret).toBe("whsec_live");
    expect(keys.fromFallback).toBe(false);
    expect(keys.mismatch).toBeNull();
  });

  it("falls back to the unsuffixed names when a mode has none of its own", () => {
    process.env.STRIPE_SECRET_KEY = "sk_test_zzz";
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = "pk_test_yyy";
    process.env.STRIPE_WEBHOOK_SECRET = "whsec_old";

    const keys = stripeKeysFor("test");
    expect(keys.secretKey).toBe("sk_test_zzz");
    expect(keys.publishableKey).toBe("pk_test_yyy");
    expect(keys.fromFallback).toBe(true);
  });

  /**
   * The failure this guards against: a live publishable key in the
   * browser against a test secret key on the server would show the
   * customer a real card form and charge nothing, or the reverse. The
   * fallback is all or nothing so the two can never be mixed.
   */
  it("does not fall back when the mode has one key of its own", () => {
    process.env.STRIPE_PUBLISHABLE_KEY_LIVE = "pk_live_bbb";
    process.env.STRIPE_SECRET_KEY = "sk_test_zzz";

    const keys = stripeKeysFor("live");
    expect(keys.publishableKey).toBe("pk_live_bbb");
    expect(keys.secretKey, "a test secret key must never back a live publishable key").toBeNull();
    expect(keys.fromFallback).toBe(false);
  });

  it("reports nothing configured when a mode is empty", () => {
    const keys = stripeKeysFor("live");
    expect(keys.secretKey).toBeNull();
    expect(keys.publishableKey).toBeNull();
    expect(keys.fromFallback).toBe(false);
  });
});

describe("a key filed under the wrong mode", () => {
  it("is caught when a live secret key sits in the test slot", () => {
    process.env.STRIPE_SECRET_KEY_TEST = "sk_live_aaa";
    process.env.STRIPE_PUBLISHABLE_KEY_TEST = "pk_test_bbb";

    const keys = stripeKeysFor("test");
    expect(keys.mismatch).toMatch(/secret key/);
    expect(keys.mismatch).toMatch(/live key/);
  });

  it("is caught when a test publishable key sits in the live slot", () => {
    process.env.STRIPE_SECRET_KEY_LIVE = "sk_live_aaa";
    process.env.STRIPE_PUBLISHABLE_KEY_LIVE = "pk_test_bbb";

    const keys = stripeKeysFor("live");
    expect(keys.mismatch).toMatch(/publishable key/);
  });

  it("names both when both are wrong", () => {
    process.env.STRIPE_SECRET_KEY_LIVE = "sk_test_aaa";
    process.env.STRIPE_PUBLISHABLE_KEY_LIVE = "pk_test_bbb";

    expect(stripeKeysFor("live").mismatch).toMatch(/secret key and the publishable key/);
  });

  it("also catches a restricted key from the wrong account", () => {
    process.env.STRIPE_SECRET_KEY_TEST = "rk_live_aaa";
    process.env.STRIPE_PUBLISHABLE_KEY_TEST = "pk_test_bbb";

    expect(stripeKeysFor("test").mismatch).toMatch(/secret key/);
  });

  it("leaves an unrecognised prefix alone, because Stripe has added prefixes before", () => {
    process.env.STRIPE_SECRET_KEY_LIVE = "sk_something_new";
    process.env.STRIPE_PUBLISHABLE_KEY_LIVE = "pk_live_bbb";

    expect(stripeKeysFor("live").mismatch).toBeNull();
  });
});
