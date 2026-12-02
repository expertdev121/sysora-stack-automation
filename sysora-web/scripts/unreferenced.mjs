/**
 * Which files under src/ nothing renders.
 *
 * Next builds a page from the app directory, so a component nobody
 * imports still typechecks, still lints, still passes the tests and
 * still ships. The December homepage rebuild left seventeen sales
 * sections in that state, and the only way to tell by reading is to
 * follow every import by hand.
 *
 * This walks the import graph from the real entry points, the special
 * files Next treats as routes, and prints what it never reached.
 *
 * Deliberately not part of `npm run verify`. The dead copy is kept on
 * purpose for now, see docs/dead-code.md, so a failing check would
 * block every commit over a decision that has already been made. Run it
 * before you edit a component, and after you delete one.
 *
 *   node scripts/unreferenced.mjs
 *
 * It reads imports as text rather than with the TypeScript compiler, so
 * a path built at runtime is invisible to it. Nothing in this
 * repository does that, and a file it names should still be confirmed
 * with a grep before anybody deletes it.
 */

import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const SRC = path.join(ROOT, "src");
const APP = path.join(SRC, "app");

/** The filenames Next itself turns into a route or a boundary. */
const ENTRY_NAMES = new Set([
  "page", "route", "layout", "template", "default", "loading", "error",
  "global-error", "not-found", "sitemap", "robots", "manifest",
  "opengraph-image", "twitter-image", "icon", "apple-icon",
]);

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.tsx?$/.test(entry)) out.push(full);
  }
  return out;
}

/** A specifier to a file on disk, or null for a package. */
function resolveSpecifier(spec, fromFile) {
  let base;
  if (spec.startsWith("@/")) base = path.join(SRC, spec.slice(2));
  else if (spec.startsWith(".")) base = path.resolve(path.dirname(fromFile), spec);
  else return null;

  const candidates = [
    base,
    base + ".ts",
    base + ".tsx",
    path.join(base, "index.ts"),
    path.join(base, "index.tsx"),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
}

function importsOf(file) {
  const text = readFileSync(file, "utf8");
  const specs = new Set();
  // `import x from "y"`, `export * from "y"`, `await import("y")`.
  for (const match of text.matchAll(/(?:from|import)\s*\(?\s*["']([^"']+)["']/g)) {
    specs.add(match[1]);
  }
  return [...specs]
    .map((spec) => resolveSpecifier(spec, file))
    .filter((resolved) => resolved !== null);
}

const entries = walk(APP).filter((file) =>
  ENTRY_NAMES.has(path.basename(file).replace(/\.tsx?$/, "")),
);

for (const extra of ["middleware.ts", "instrumentation.ts"]) {
  const candidate = path.join(SRC, extra);
  if (existsSync(candidate)) entries.push(candidate);
}

const reached = new Set();
const pending = [...entries];
while (pending.length > 0) {
  const file = pending.pop();
  if (reached.has(file)) continue;
  reached.add(file);
  for (const dependency of importsOf(file)) {
    if (!reached.has(dependency)) pending.push(dependency);
  }
}

const relative = (file) => path.relative(ROOT, file).split(path.sep).join("/");
const unreferenced = walk(SRC)
  .filter((file) => !reached.has(file))
  .map(relative)
  .sort();

console.log(`${entries.length} entry points reached ${reached.size} of ${walk(SRC).length} files.`);

if (unreferenced.length === 0) {
  console.log("Nothing under src/ is unreferenced.");
} else {
  console.log(`\n${unreferenced.length} files nothing renders:\n`);
  for (const file of unreferenced) console.log(`  ${file}`);
  console.log("\nSee docs/dead-code.md before editing or deleting any of these.");
}
