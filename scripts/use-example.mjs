import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const preset = String(process.argv[2] || "").trim().toLowerCase();
const supported = new Set(["opencode", "codex", "claude-code"]);
const dryRun = process.argv.includes("--dry-run");

if (!supported.has(preset)) {
  console.error("Choose a starter: opencode, codex, or claude-code");
  process.exit(1);
}

const source = path.join(root, "examples", preset, "dashboard.config.js");
const target = path.join(root, "dashboard.config.js");
await fs.access(source);
if (!dryRun) await fs.copyFile(source, target);

console.log(`${dryRun ? "Verified" : "Loaded"} the ${preset} starter${dryRun ? "" : " into dashboard.config.js"}.`);
console.log("Edit the names, missions, links, and status values, then open index.html.");
