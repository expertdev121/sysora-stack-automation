import type { NextConfig } from "next";

/**
 * Permanent redirects.
 *
 * /services and /about are real pages again, so they no longer appear
 * here. The old catalogue's slugs point at the page that replaced each
 * one, which passes on whatever authority they earned, and the retired
 * systems audit goes to the hub because it has no direct replacement.
 *
 * /on-demand-ghl-team moved to /for/agencies so that the two audience
 * pages share a shape. The old URL must keep working, because it has
 * been shared and is on the announcement bar of cached pages.
 *
 * /case-studies and its four write-ups are off the site, and so is
 * /blog, which this site never had. Both are 308s now, on the SEO
 * brief of 2 December 2026: a 302 leaves the old URL in the index and
 * splits the signal, and the point of redirecting them is to hand that
 * signal to /about and /guides. The copy is still in
 * src/content/articles, so the pages can be restored, but a 308 has
 * told search engines the move is final and is slow to undo.
 *
 * The first rule sends the apex to www. Everything the site publishes
 * is a www URL, so a page reachable on both hosts is the same page
 * competing with itself. It can also be done at the host, and on Vercel
 * that is the better place for it, so this is the belt to that braces.
 */
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/services/a2p-ghl-verification", destination: "/services/a2p-10dlc-registration", permanent: true },
      { source: "/services/gohighlevel-setup-rebuild", destination: "/services/gohighlevel-setup-and-rebuild", permanent: true },
      { source: "/services/funnel-website-build", destination: "/services/funnels-and-websites", permanent: true },
      { source: "/services/api-custom-integrations", destination: "/services/api-integrations", permanent: true },
      { source: "/services/crm-migration-data-cleanup", destination: "/services/crm-migration", permanent: true },
      { source: "/services/ai-agents-assistants", destination: "/services/ai-agents", permanent: true },
      { source: "/services/systems-audit-documentation", destination: "/services", permanent: true },
      { source: "/on-demand-ghl-team", destination: "/for/agencies", permanent: true },
      { source: "/hire-ghl-developer", destination: "/guides/hire-gohighlevel-developer", permanent: true },
      { source: "/systems-review", destination: "/", permanent: true },
      { source: "/systems-team", destination: "/", permanent: true },
      { source: "/build-request", destination: "/request-estimate", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "sysorastack.com" }],
        destination: "https://www.sysorastack.com/:path*",
        permanent: true,
      },
      { source: "/case-studies", destination: "/about", permanent: true },
      { source: "/case-studies/:slug*", destination: "/about", permanent: true },
      { source: "/blog", destination: "/guides", permanent: true },
      { source: "/blog/:slug*", destination: "/guides", permanent: true },
      // Search Console reports both of these as 404s. /ai-employees was
      // the old name for the AI agents service, so it keeps its page.
      // /compare was a comparison section that was never written, and
      // has nowhere more specific to go than the homepage.
      { source: "/ai-employees", destination: "/services/ai-agents", permanent: true },
      { source: "/ai-employees/:slug*", destination: "/services/ai-agents", permanent: true },
      { source: "/compare", destination: "/", permanent: true },
      { source: "/compare/:slug*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
