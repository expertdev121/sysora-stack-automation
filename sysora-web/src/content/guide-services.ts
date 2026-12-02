/**
 * Which service each guide belongs to.
 *
 * One map, read in both directions: a guide links the service that does
 * the work it describes, and a service lists the guides about it. Two
 * hand-maintained lists would drift, and a guide pointing at a service
 * that does not point back is a dead end for a reader who is nearly
 * ready to buy.
 *
 * The two hiring guides point at /pricing rather than a service: they
 * answer "what does this cost compared with a hire", and the pack table
 * is the answer.
 */

export const GUIDE_SERVICE: Readonly<Record<string, string>> = {
  "a2p-10dlc-registration-gohighlevel": "/services/a2p-10dlc-registration",
  "gohighlevel-missed-call-text-back": "/services/a2p-10dlc-registration",
  "migrate-hubspot-to-gohighlevel": "/services/crm-migration",
  "migrate-activecampaign-to-gohighlevel": "/services/crm-migration",
  "migrate-keap-to-gohighlevel": "/services/crm-migration",
  "migrate-pipedrive-to-gohighlevel": "/services/crm-migration",
  "n8n-gohighlevel-integration": "/services/api-integrations",
  "gohighlevel-api": "/services/api-integrations",
  "gohighlevel-workflow-not-triggering": "/services/workflow-automation",
  "gohighlevel-setup-cost": "/services/gohighlevel-setup-and-rebuild",
  "gohighlevel-snapshots": "/services/gohighlevel-setup-and-rebuild",
  "gohighlevel-saas-mode-setup": "/services/gohighlevel-setup-and-rebuild",
  "gohighlevel-vs-in-house-hire": "/pricing",
  "hire-gohighlevel-developer": "/pricing",
};

/** The page a guide should send a nearly-decided reader to. */
export function serviceForGuide(slug: string): string | null {
  return GUIDE_SERVICE[slug] ?? null;
}

/** The guides written about one service, by its slug. */
export function guideSlugsForService(serviceSlug: string): string[] {
  const path = `/services/${serviceSlug}`;
  return Object.entries(GUIDE_SERVICE)
    .filter(([, target]) => target === path)
    .map(([guideSlug]) => guideSlug);
}
