import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skipDirs = new Set([".git", "node_modules", "dist"]);
const textExtensions = new Set([".css", ".html", ".js", ".json", ".md", ".mjs", ".svg", ".txt"]);
const forbidden = [
  /users[\\/][^\\/]+/i,
  /\b[A-Z]:[\\/]/,
  /secret/i,
  /token/i,
  /password/i,
  /credential/i
];

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (skipDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else files.push(full);
  }
  return files;
}

const self = fileURLToPath(import.meta.url);
const files = (await walk(root)).filter((file) => !/package-lock\.json$/i.test(file)
  && path.resolve(file) !== path.resolve(self)
  && textExtensions.has(path.extname(file).toLowerCase()));
const hits = [];
for (const file of files) {
  const text = await fs.readFile(file, "utf8").catch(() => "");
  const scanText = text.replace(/data-cf-beacon\s*=\s*'\{\s*"token"\s*:\s*"[a-f0-9]{32}"\s*\}'/gi, "data-cf-beacon=PUBLIC_CLOUDFLARE_SITE_ID");
  for (const pattern of forbidden) {
    if (pattern.test(scanText)) hits.push({ file: path.relative(root, file), pattern: String(pattern) });
  }
}

if (hits.length) {
  console.error(JSON.stringify({ ok: false, hits }, null, 2));
  process.exit(1);
}

// V2 keeps its existing site analytics. The new V3 landing page works offline.
const indexHtml = await fs.readFile(path.join(root, "v2.html"), "utf8");
const demo = await fs.readFile(path.join(root, "index.html"), "utf8");
if (!demo.includes("connect-src 'none'") || !demo.includes("form-action 'none'") ||
    /<script\b[^>]*\bsrc\s*=|<iframe\b|\bfetch\s*\(|XMLHttpRequest|new WebSocket|sendBeacon|cloudflareinsights\.com/i.test(demo)) {
  throw new Error("The V3 demo must keep its data in the browser.");
}
const analyticsBeaconCount = (indexHtml.match(/static\.cloudflareinsights\.com\/beacon\.min\.js/g) || []).length;
if (analyticsBeaconCount !== 1) {
  console.error(JSON.stringify({ ok: false, issue: "Expected exactly one Cloudflare Web Analytics script.", analyticsBeaconCount }, null, 2));
  process.exit(1);
}

console.log(JSON.stringify({ ok: true, checkedFiles: files.length, analyticsBeaconCount }, null, 2));
