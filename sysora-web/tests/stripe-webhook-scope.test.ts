import { describe, expect, it } from "vitest";

import { ownRequestId } from "@/lib/sales/webhook-scope";

/**
 * The live Stripe account is shared with another business, so the
 * webhook is sent their payments as well as ours. The handler ignored
 * them already, but it recorded every event before deciding, which put
 * their customers' payment data in this database. These are the cases
 * that decision has to get right, in both directions: dropping one of
 * our own events would lose a paid order.
 */

const REQUEST_ID = "1128b4c0-0ea7-4925-ad11-fff12000835a";

describe("which Stripe events belong to this site", () => {
  it("keeps a payment_intent carrying our metadata", () => {
    const event = {
      data: {
        object: {
          id: "pi_3UiFvmRmprXzbwmi0rnyQVEB",
          metadata: {
            customer_id: "f9faed73-7552-491c-afac-1eecca768edf",
            reference: "SYS-001020",
            request_id: REQUEST_ID,
          },
        },
      },
    };
    expect(ownRequestId(event)).toBe(REQUEST_ID);
  });

  it("keeps a charge, because Stripe copies the intent's metadata onto it", () => {
    // Verified against the real ch_3UiFvmRmprXzbwmi0I80KxKt, which has
    // the same three keys as its intent. A refund arrives as a charge
    // event, so if this were not true every refund would be dropped.
    const event = {
      data: {
        object: {
          id: "ch_3UiFvmRmprXzbwmi0I80KxKt",
          payment_intent: "pi_3UiFvmRmprXzbwmi0rnyQVEB",
          metadata: { reference: "SYS-001020", request_id: REQUEST_ID },
        },
      },
    };
    expect(ownRequestId(event)).toBe(REQUEST_ID);
  });

  it("drops the other business's payment, which is the whole point", () => {
    const event = {
      data: {
        object: {
          id: "pi_3UiIsuHrlir6aeH31gnXIkiA",
          amount: 100100,
          description: "Auto-Recharge for Sub-Account - GiveSuite LLC",
          metadata: {},
        },
      },
    };
    expect(ownRequestId(event)).toBeNull();
  });

  it.each([
    ["no metadata at all", { data: { object: { id: "pi_x" } } }],
    ["null metadata", { data: { object: { id: "pi_x", metadata: null } } }],
    ["an empty request_id", { data: { object: { metadata: { request_id: "" } } } }],
    ["a whitespace request_id", { data: { object: { metadata: { request_id: "   " } } } }],
    ["a non-string request_id", { data: { object: { metadata: { request_id: 12 } } } }],
    ["no object", { data: {} }],
    ["no data", {}],
    ["null data", { data: null }],
  ])("drops an event with %s", (_name, event) => {
    expect(ownRequestId(event as { data?: { object?: unknown } | null })).toBeNull();
  });

  it("trims, so a padded id still matches the row it refers to", () => {
    const event = { data: { object: { metadata: { request_id: `  ${REQUEST_ID}  ` } } } };
    expect(ownRequestId(event)).toBe(REQUEST_ID);
  });
});
