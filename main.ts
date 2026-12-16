// Bring the most people to the bounties you make on make.fun
// (edition bounty-entrants-daily-20261216-0000, deadline
// 17 Dec 2026 07:00 WIB). The sponsored bounty named in
// BOUNTY.json is the real entry: make.fun counts its distinct
// counted entrants in its own database. This small program
// checks the file shape and copies it into the output folder.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "BOUNTY.json");

const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));
if (typeof parsed !== "object" || parsed === null) {
  throw new Error("BOUNTY.json must hold one JSON object");
}
const bounties = (parsed as { bounties?: unknown }).bounties;
if (!Array.isArray(bounties) || bounties.length < 1 || bounties.length > 100) {
  throw new Error("BOUNTY.json must name between 1 and 100 bounties");
}
for (const item of bounties) {
  if (typeof item !== "string" || !item.startsWith("https://make.fun/bounty/")) {
    throw new Error("each bounty must be a https://make.fun/bounty/<slug> address");
  }
  if (item.includes("REPLACE")) {
    throw new Error("BOUNTY.json still holds a placeholder slug");
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "BOUNTY.json"));
console.log(`named ${bounties.length} sponsored bounty for the entrants count`);
