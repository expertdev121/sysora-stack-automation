/**
 * Tells IndexNow which URLs changed.
 *
 * Bing, and so ChatGPT and Copilot search, which read Bing's index, will
 * otherwise find a changed page whenever they next crawl it. For a site
 * this small that can be weeks. One POST here replaces that wait.
 *
 * Run by hand, not by `prebuild`. Every deploy touches a bundle, most
 * deploys do not change a page a reader would see, and submitting all
 * thirty-five URLs on each one is the behaviour the 429 exists to stop.
 * So: `npm run indexnow`, after a deploy that adds or changes pages.
 *
 * The URL list is read from the live sitemap rather than built here,
 * because the sitemap is already the one list of what the site
 * publishes, and a second list would drift from it. It is read from
 * production, so this submits what is live, not what is on this branch.
 *
 * The key is public by design. IndexNow's whole verification is that
 * KEY_LOCATION serves the key, which proves whoever submitted controls
 * the host. It lives here and in that one file, and nowhere else.
 */

const HOST = "www.sysorastack.com";
const KEY = "574da2b08005645375f5cc1daf660aaa";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP = `https://${HOST}/sitemap.xml`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

/** Every <loc> in the sitemap, in the order it lists them. */
function locations(xml: string): string[] {
  const found = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  return [...new Set(found)];
}

/**
 * What each status means, in the terms that tell you what to go and fix.
 * IndexNow answers with a status and no body worth reading, so this is
 * the whole diagnosis.
 */
function explain(status: number): { ok: boolean; message: string } {
  switch (status) {
    case 200:
      return { ok: true, message: "accepted" };
    case 202:
      return { ok: true, message: "accepted, the key is still being validated" };
    case 400:
      return { ok: false, message: "bad request, the JSON body was rejected" };
    case 403:
      return {
        ok: false,
        message: `the key file was not found at ${KEY_LOCATION}, or its contents did not match the key`,
      };
    case 422:
      return { ok: false, message: `a URL in the list does not belong to ${HOST}` };
    case 429:
      return { ok: false, message: "too many requests, this was submitted too often" };
    default:
      return { ok: false, message: "unexpected status" };
  }
}

async function main(): Promise<void> {
  const sitemap = await fetch(SITEMAP, { headers: { "User-Agent": "sysora-indexnow" } });
  if (!sitemap.ok) {
    console.error(`[indexnow] could not read ${SITEMAP}: HTTP ${sitemap.status}`);
    process.exitCode = 1;
    return;
  }

  const urlList = locations(await sitemap.text());
  if (urlList.length === 0) {
    console.error(`[indexnow] ${SITEMAP} listed no URLs, nothing to submit`);
    process.exitCode = 1;
    return;
  }

  const foreign = urlList.filter((u) => new URL(u).host !== HOST);
  if (foreign.length > 0) {
    // IndexNow answers 422 for the whole batch if one URL is off-host,
    // so it is worth saying which one before spending the request.
    console.error(`[indexnow] these URLs are not on ${HOST}, which IndexNow rejects as 422:`);
    for (const u of foreign) console.error(`  ${u}`);
    process.exitCode = 1;
    return;
  }

  console.log(`[indexnow] submitting ${urlList.length} URLs from ${SITEMAP}`);
  console.log(`[indexnow] key location ${KEY_LOCATION}`);

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });

  const { ok, message } = explain(response.status);
  console.log(`[indexnow] HTTP ${response.status}: ${message}`);
  if (!ok) process.exitCode = 1;
}

main().catch((error: unknown) => {
  console.error("[indexnow] failed:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
