import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { packs, DEFAULT_PACK, faq, refund, hero, checkout } from "@/content/landing/sales";

/**
 * The offer itself, and the promises made about it.
 *
 * Prices are quoted in several places that nothing links together: the
 * pack table, the hero, the FAQ, the terms. The cancellation terms were
 * contradictory across four of them once, which is the failure this
 * guards against.
 *
 * Since the monthly plan was withdrawn, the same guard runs the other
 * way: nothing outside the terms may describe a plan that renews, a
 * cycle that resets, or a subscription to cancel, because none of
 * those is sold any more.
 */

describe("the pack table", () => {
  it("is the seven published sizes", () => {
    expect(packs.map((p) => p.hours)).toEqual([5, 10, 25, 50, 75, 100, 150]);
  });

  it("prices every pack at its stated hourly rate", () => {
    for (const pack of packs) {
      expect(pack.price, `${pack.hours}h`).toBe(pack.hours * pack.rate);
    }
  });

  it("gets cheaper per hour as the pack grows, never dearer", () => {
    const rates = packs.map((p) => p.rate);
    expect(rates).toEqual([...rates].sort((a, b) => b - a));
  });

  it("runs from the advertised $19 down to the advertised $13", () => {
    expect(packs[0].rate).toBe(19);
    expect(packs[packs.length - 1].rate).toBe(13);
  });

  it("opens the calculator on a pack that exists", () => {
    expect(packs[DEFAULT_PACK]).toBeDefined();
  });
});

describe("only a one-time pack is offered", () => {
  // A plan that renews, a cycle that resets, a subscription to cancel:
  // the site sells none of them, so no customer-facing copy may
  // mention one. The terms are exempt and are not read here.
  const RECURRING = /monthly plan|billing cycle|cycle resets|renewal|renews|roll(s)? over each/i;

  it("the hero promises no contract rather than a cancellation window", () => {
    expect(hero.bullets.join(" ")).not.toMatch(RECURRING);
    expect(hero.bullets).toContain("No contract");
  });

  it("the checkout summary promises no contract", () => {
    expect(checkout.summary.bullets.join(" ")).not.toMatch(RECURRING);
    expect(checkout.summary.bullets).toContain("No contract");
  });

  it("the checkout lead says the purchase is one-time and 60 days long", () => {
    expect(checkout.plan.lead).toBe(
      "One-time purchase only. Hours valid 60 days from purchase.",
    );
  });

  it("offers no monthly validity for the checkout to show", () => {
    expect(checkout.plan).not.toHaveProperty("validityMonthly");
    expect(checkout.summary).not.toHaveProperty("noteMonthly");
  });

  it("asks no question about cancelling a plan", () => {
    expect(faq.items.map((i) => `${i.q} ${i.a}`).join(" ")).not.toMatch(RECURRING);
  });

  it("states no refund rule for a plan that renews", () => {
    expect(refund.rules.map((r) => `${r.label} ${r.body ?? ""}`).join(" ")).not.toMatch(
      RECURRING,
    );
  });
});

describe("claims we cannot make", () => {
  /**
   * Marketing copy only. The privacy policy states statutory response
   * windows, "we respond within 45 days" and similar, because data
   * protection law requires them to be published. Those are obligations
   * we are under, not service promises we are making.
   */
  const CONTENT = path.resolve(__dirname, "../src/content/landing");

  function files(dir = CONTENT): string[] {
    return readdirSync(dir).flatMap((e) => {
      const full = path.join(dir, e);
      if (statSync(full).isDirectory()) return files(full);
      return full.endsWith(".ts") ? [full] : [];
    });
  }

  it("promises no response time or business-day window", () => {
    // A response-time promise is the one claim the business has
    // explicitly refused to make, because none has been operationalised.
    const BAD = [
      /within \d+ (minutes|hours|business days)/i,
      /respond within/i,
      /\b\d+\s*(?:to|-)\s*\d+\s*business days\b/i,
      /guaranteed response/i,
    ];
    const hits: string[] = [];
    for (const file of files()) {
      const text = readFileSync(file, "utf8");
      text.split("\n").forEach((line, i) => {
        if (line.trim().startsWith("*") || line.trim().startsWith("//")) return;
        for (const re of BAD) {
          if (re.test(line)) hits.push(`${path.basename(file)}:${i + 1}: ${line.trim().slice(0, 90)}`);
        }
      });
    }
    expect(hits).toEqual([]);
  });

  it("keeps the 60-day pack validity consistent", () => {
    const entry = faq.items.find((i) => /roll over/i.test(i.q));
    expect(entry!.a).toMatch(/60 days/);
  });
});

describe("the FAQ", () => {
  it("has no empty entries", () => {
    for (const item of faq.items) {
      expect(item.q.trim().length, item.q).toBeGreaterThan(5);
      expect(item.a.trim().length, item.q).toBeGreaterThan(20);
    }
  });

  it("asks each question once", () => {
    const seen = faq.items.map((i) => i.q.toLowerCase().trim());
    expect(new Set(seen).size).toBe(seen.length);
  });
});
