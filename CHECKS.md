# CHECKS.md — verification record for The Lantern Keeper

Date: 2026-12-07 (Beijing). Contest deadline: 2026-12-08 04:00 Beijing (2026-12-07 20:00 UTC).
All checks run locally on this machine (Node v24.22.1; headless Chrome for Testing 158.0.8127.107
via playwright-core). Nothing was submitted.

## 1. `node main.ts` — clean, deterministic

```sh
rm -rf /tmp/out1 /tmp/out2
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts   # -> "wrote /tmp/out1/dossier.json"
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts   # -> "wrote /tmp/out2/dossier.json"
diff -r /tmp/out1 /tmp/out2                 # identical, no differences
```

- Exit code 0 both runs. Output holds `game/`, `screenshots/`, `dossier.json`.
- `dossier.json` is 538,559 bytes (cap 1.5 MiB). No DossierError.

## 2. Game plays offline, no network requests

- `grep -rn "http" game/` finds no external references (only a `data:,` favicon).
- Playwright request listener during the full playthrough: zero failed requests,
  zero requests outside localhost, zero console errors, zero page errors.

## 3. Full playthrough (real clicks in headless Chrome, live game, no `?shot=`)

Click path and observed state:

| Step | Click | Observed |
| --- | --- | --- |
| start | — | message "The night market hums…", dialogue hidden, inventory empty, 4 hotspots, win hidden |
| 1 | Talk (Grandma Lin) | Dialogue opens: "The Great Lantern has gone dark, child. Catch the fireflies' light and a spark, and the market will glow again. The jar is by the crates — and there's a matchbox in the old chest." |
| 2 | Continue, then Take (Firefly Jar) | "You take the Firefly Jar…", slot 1 filled, hotspots drop to 3 |
| 3 | Take (Matchbox) | "You lift the Matchbox from the old chest…", slot 2 filled, hotspots drop to 2 |
| 4 | Light it (Great Lantern) | "The fireflies rise, the match catches — and the Great Lantern wakes!", win screen shown ("The market glows again! … You did it — thank you for playing.") |

- No dead ends: clicking the lantern without both items shows a hint naming what's missing.
- Play again resets to the opening state (win hidden, inventory empty, 4 hotspots).
- Keyboard: focusing the Talk hotspot and pressing Enter opens the dialogue.

## 4. Screenshots — real renders of the game's own code

Taken with headless Chrome (playwright-core + Chrome for Testing), viewport 1280x1080,
JPEG quality 82, from the deterministic `?shot=` states (same game code, saved states).
Each visually inspected. All are 1280x1080 (long side 1280 = cap, short side 1080 >= 480)
and under the 256 KiB cap:

| File | Size | Shows (verified by eye) |
| --- | --- | --- |
| `screenshots/1-start.jpg` | 97,573 B | Opening scene, Mira, Grandma Lin, 4 labelled hotspots, empty inventory strip |
| `screenshots/2-dialogue.jpg` | 116,262 B | Grandma Lin's dialogue line open, scene + hotspots behind it |
| `screenshots/3-inventory.jpg` | 92,822 B | Inventory strip with both objects filled (Firefly Jar, Matchbox), lantern still dark |
| `screenshots/4-win.jpg` | 73,801 B | Lit golden lantern, win card "The market glows again! … You did it", Play again button |

Note: the first attempt shot at 1280x800 and the dialogue/inventory fell below the fold;
re-shot at 1280x1080 so every required element is visible in its screenshot.

## 5. Repo size and limits

- Whole staged repo: 472,108 bytes (~0.45 MiB) — well under 1 MiB.
- `game/`: 8 source files, ~28 KB. `screenshots/`: 4 files, ~380 KB total.
- `vendor/makefun-game.ts` is byte-identical to the kit starter (sha256
  `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`).
- License: MIT, `LICENSE` at repo root. `.makefun/owner.json` holds Lee's Phantom wallet
  `7eFaGHbyD8uRpSAq6izPGETZ8VKJhLZGdiwwuDrrQWeX`.

## 6. Known limitations / not verified

- The kit CLI's `check` and `submit` were NOT run (they need Lee's sign-in); the parent
  agent should run the kit check from the unpacked kit before submitting.
- The game uses ES modules, so like the kit starter it must be served over HTTP(S)
  (e.g. `node serve.ts`) — opening `game/index.html` via `file://` will not load modules
  in Chrome. This matches the contest's "served by any static HTTP server" wording.
- The transcript bundle was not produced with the kit CLI; `transcripts/BUILD_LOG.md` is
  the handed-over session record instead.
- Sounds are WebAudio bleeps that only start on a user click; screenshots are silent
  renders and unaffected.
