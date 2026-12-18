// Ember Duel — make.fun "Make the best card game" entry
// Node 22.18+ (erasable TypeScript only — no enums, namespaces, or
// parameter properties, so `node main.ts` runs it directly).
//
// What it does:
//   1. Verifies the deliverables the bounty asks for exist and are sane:
//      - game/index.html: the playable game, static files only, no network
//      - screenshots/*.png: 3+ real renders of the game's own code
//      - vendor/makefun-game.ts: copied from the make.fun kit unchanged
//        (the kit is fetched by the make.fun skill flow; see README.md)
//   2. Writes out/dossier.json summarising the entry for the judge.
//
// Run:  node main.ts            (from this directory)
// Check: node main.ts --check   (verify only, no output written)

import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const checkOnly = process.argv.includes("--check");

function fail(msg: string): never {
  console.error("FAIL: " + msg);
  process.exit(1);
}

const gameHtml = join(root, "game", "index.html");
if (!existsSync(gameHtml)) fail("game/index.html missing");
const html = readFileSync(gameHtml, "utf8");

// No network: the game must play offline from its own files.
const external = html.match(/https?:\/\/[^\s"'<>]+/g) || [];
if (external.length > 0) fail("game/index.html references external URLs: " + external.join(", "));
if (!html.includes("Ember Duel")) fail("game title missing from index.html");
for (const needle of ["titleScreen", "gameScreen", "winScreen", "loseScreen", "END TURN"]) {
  if (!html.includes(needle)) fail("game/index.html missing required element: " + needle);
}

const shotsDir = join(root, "screenshots");
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((f) => f.endsWith(".png")).sort()
  : [];
if (shots.length < 3) fail(`need at least 3 screenshots, found ${shots.length}`);
for (const s of shots) {
  const size = statSync(join(shotsDir, s)).size;
  if (size < 10_000) fail(`screenshot ${s} suspiciously small (${size} bytes)`);
}

const vendor = join(root, "vendor", "makefun-game.ts");
const vendorPresent = existsSync(vendor);
if (!vendorPresent) {
  console.warn("WARN: vendor/makefun-game.ts not present yet — copy it from the make.fun kit unchanged (see README.md).");
}

const dossier = {
  game: "Ember Duel",
  bounty: "Make the best card game",
  bountyUrl: "https://make.fun/bounty/best-card-game-20261218-0000",
  prize: "$100 USDC (50 places paid; 1st $20)",
  deadlineUtc: "2026-12-19T00:00:00Z",
  description:
    "Original turn-based card battler. You are the Ember Knight (30 HP) vs the AI Shadow Warden (30 HP). " +
    "3 energy a turn; play Strike / Heavy Blow / Guard / Ember Bolt / Mend / Leech Ember / Focus from a 5-card hand. " +
    "Shield blocks damage, Burn ticks, keyboard (1-5, Space) and mouse play. Title screen, live duel table with " +
    "both hands, HP bars, shield/burn/energy chips, turn log and duel record, plus win and loss screens. " +
    "Single static HTML file, no network, no assets, no libraries; sounds are tiny WebAudio blips.",
  files: {
    game: ["game/index.html"],
    screenshots: shots.map((s) => "screenshots/" + s),
    vendor: vendorPresent ? ["vendor/makefun-game.ts"] : [],
  },
  screenshotsNote:
    "Real renders of the game's own code (headless Chromium, 1280x800): title.png, play.png (mid-duel, turn 3), " +
    "win.png (Victory screen), loss.png (Defeat screen). States are produced by the game's own ?demo= play/win/loss hooks.",
  builtBy: "background agent, 2026-12-18; not yet submitted — submission needs the owner's make.fun account + API key (see README.md).",
};

console.log(`OK: game/index.html (${(statSync(gameHtml).size / 1024).toFixed(1)} KB, no external URLs)`);
console.log(`OK: ${shots.length} screenshots: ${shots.join(", ")}`);
console.log(vendorPresent ? "OK: vendor/makefun-game.ts present" : "WARN: vendor/makefun-game.ts missing (kit step pending)");

if (!checkOnly) {
  mkdirSync(join(root, "out"), { recursive: true });
  writeFileSync(join(root, "out", "dossier.json"), JSON.stringify(dossier, null, 2));
  console.log("Wrote out/dossier.json");
}
