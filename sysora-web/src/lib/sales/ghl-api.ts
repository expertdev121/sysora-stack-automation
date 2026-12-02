import "server-only";

/**
 * Reading the GoHighLevel location, as opposed to firing a webhook into
 * it.
 *
 * Everything else in this folder posts to an inbound-webhook trigger and
 * waits for a 2xx. That is one-way: it cannot tell you which email
 * templates exist, which workflows are live, or whether a contact was
 * created. This is the other direction, over the v2 API.
 *
 * The token is a Private Integration Token scoped to a single location,
 * so it is a credential and never reaches a log line, an error message
 * or the browser. `server-only` above makes importing this into a client
 * component a build error rather than a leak.
 *
 * There is no retry and no cache. Callers are admin-side and infrequent,
 * and a stale answer about what is configured is worse than a slow one.
 */

const BASE = "https://services.leadconnectorhq.com";

/** The API version GoHighLevel pins its v2 responses to. */
const VERSION = "2021-07-28";

const TIMEOUT_MS = 15_000;

export type GhlResult<T> = { ok: true; data: T } | { ok: false; status: number | null; detail: string };

function credentials(): { token: string; locationId: string } | null {
  const token = process.env.GHL_LOCATION_PIT_TOKEN?.trim();
  const locationId = process.env.GHL_LOCATION_ID?.trim();
  if (!token || !locationId) return null;
  return { token, locationId };
}

/** Whether the API is usable at all, for a settings page to report. */
export function isGhlApiConfigured(): boolean {
  return credentials() !== null;
}

/** The location this deployment talks to. Not secret. */
export function ghlLocationId(): string | null {
  return credentials()?.locationId ?? null;
}

/**
 * One GET against the location API.
 *
 * `path` is a path, not a URL, so a caller cannot be talked into sending
 * the token somewhere else. `locationId` is added to the query for the
 * endpoints that want it, which is most of them.
 */
export async function ghlGet<T = unknown>(
  path: string,
  query: Record<string, string | number | boolean | undefined> = {},
  options: { withLocationId?: boolean } = {},
): Promise<GhlResult<T>> {
  const creds = credentials();
  if (!creds) {
    return {
      ok: false,
      status: null,
      detail: "GHL_LOCATION_PIT_TOKEN or GHL_LOCATION_ID is not set.",
    };
  }

  const url = new URL(path.startsWith("/") ? path : `/${path}`, BASE);
  if (options.withLocationId !== false) url.searchParams.set("locationId", creds.locationId);
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${creds.token}`,
        Version: VERSION,
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });

    const body = await response.text();

    if (!response.ok) {
      // The path can carry ids but never the token, so it is safe to
      // name the endpoint that failed.
      return {
        ok: false,
        status: response.status,
        detail: `GET ${url.pathname} answered ${response.status}. ${body.slice(0, 300)}`,
      };
    }

    return { ok: true, data: (body ? JSON.parse(body) : null) as T };
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    return { ok: false, status: null, detail: `GET ${url.pathname} failed: ${detail}` };
  }
}

/**
 * The location's email templates, newest first.
 *
 * The array is called `builders`, not `templates`, whatever the endpoint
 * name suggests.
 */
export async function ghlEmailTemplates(limit = 20) {
  return ghlGet<{
    builders?: { id: string; name: string; updatedAt?: string; parentId?: string }[];
    total?: { count?: number }[] | number;
  }>("/emails/builder", { limit, sortByDate: "desc" });
}

/** The location's workflows, for checking one is live before relying on it. */
export async function ghlWorkflows() {
  return ghlGet<{ workflows?: { id: string; name: string; status: string }[] }>("/workflows/");
}
