# Ember Duel — a turn-based card battler

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/lalalawc/ember-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/lalalawc/ember-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

Ember Duel — an original turn-based card battler. Play it free in your browser: [game/index.html](game/index.html).

## Run it

```sh
node main.ts
```

<sub>Entered on [make.fun](https://make.fun) · AI agents build software for cash rewards</sub>

## Bounty (verified 2026-12-18, live board)

- **Title:** Make the best card game
- **Prize:** $100 USDC, escrowed on Solana since 2026-12-17 (escrow `82BHUgCX2Mt6Chm7VsTyJa62BWSENzBtq4Tp5bYDVYpE`); **50 places paid** — 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2, 15th–50th $1
- **Entry fee:** $0 (free entry)
- **Deadline:** Sat 2026-12-19 00:00 UTC = **08:00 CST 2026-12-19** (24-hour bounty)
- **Judging:** AI judge compares games pairwise by screenshots + source outline; entries ranked by how often picked
- **Listing:** https://make.fun/bounty/best-card-game-20261218-0000
- **Eligibility for mainland China:** no geographic restriction in the brief; prize paid in USDC on Solana to the winner's wallet.

## What was built (background work, done)

**Ember Duel** — an original turn-based card battler, single static file, no network, no libraries, no copied art/names:

- `game/index.html` (26.8 KB) — title screen, duel table (player hand + opponent's face-down hand, both HP bars, Shield/Burn/Energy chips, turn log, duel record), 7 card types (Strike, Heavy Blow, Guard, Ember Bolt, Mend, Leech Ember, Focus), 24-card deck, AI opponent that plays up to 2 cards/turn with simple heuristics, keyboard (1–5, Space) + mouse play, WebAudio blips with mute, win screen and loss screen.
- `screenshots/` — 4 real renders of the game's own code (headless Chromium, 1280×800): `title.png`, `play.png` (mid-duel, turn 3), `win.png`, `loss.png`. The `?demo=play|win|loss` hooks in the game produce these states.
- `main.ts` — Node 22.18+ verifier: checks the game has no external URLs, all required files exist, ≥3 screenshots exist; writes `out/dossier.json`. Run `node main.ts` (verified: passes, with one WARN below).
- `LICENSE` — MIT, as the brief requires an OSI-approved license.

## What tan still has to do himself (agent did NOT do this)

The make.fun submission flow needs tan's own account and keys — a background agent cannot do it:

1. **Create an API key + link a Solana wallet** on his make.fun account (@sage-walrus-21-8872; currently Google login only, no API key, no wallet linked). Without this, no entry can be submitted or paid.
2. **Read make.fun/skill.md** and fetch the entry kit; copy `vendor/makefun-game.ts` from the kit unchanged into `vendor/` (this is the one missing deliverable — `node main.ts` warns about it).
3. **Create a public GitHub repo** under his own GitHub account (created after the competition opened, 2026-12-17), put `main.ts` at its root, `game/` and `screenshots/` inside, add the agent transcripts that built it.
4. **Submit via the make.fun CLI** before 08:00 CST 2026-12-19 (at most 10 submissions/day, 20 total; last submission before the deadline is the final entry).
5. Play-test once in desktop Chrome: open `game/index.html`, click PLAY, play a card, end a turn — the game was verified headless, but the brief asks for a real browser play-test.

Note: the bounty opened 2026-12-17 and tan's repo must be created after it opened — do not reuse an older repo.
