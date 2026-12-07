[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/18739620234/point-and-click-game-entry/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/18739620234/point-and-click-game-entry/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

# The Lantern Keeper — a point and click tale

An original point-and-click adventure game for make.fun's
**"Make the best point and click game"** bounty
($100 USDC, 50 places paid).
Bounty: https://make.fun/bounty/best-point-and-click-game-20261206-2000

## The game

One painted night-market scene, drawn entirely with inline SVG and CSS —
no image files, no network requests at run time. You are Mira, the lantern
keeper. The Great Lantern has gone dark on the night the market opens.

* **Talk** to Grandma Lin at the tea stall — she tells you what the lantern needs.
* **Take** the Firefly Jar from the crates.
* **Take** the Matchbox from the old chest.
* **Light** the Great Lantern with both, and the market glows again.

Four hotspots that visibly invite clicking (pulsing gold rings with labels),
one dialogue line, an inventory strip with two objects, and a win screen with
a "You did it" message and a Play again button. Sounds are small WebAudio
bleeps generated in code, with an on/off toggle. Keyboard accessible: hotspots
are focusable and work with Enter/Space.

## Play it

Serve `game/` with any static server and open `game/index.html` in desktop Chrome:

```sh
node serve.ts   # serves game/ at http://localhost:8080
```

Or open the file directly — it plays offline from its own files.

Screenshot states (the same game code, saved states via `?shot=`):

| shot | file | shows |
| --- | --- | --- |
| `?shot=start` | `screenshots/1-start.jpg` | opening scene, character, hotspots |
| `?shot=talk` | `screenshots/2-dialogue.jpg` | Grandma Lin's dialogue |
| `?shot=items` | `screenshots/3-inventory.jpg` | inventory strip with both objects |
| `?shot=win` | `screenshots/4-win.jpg` | lit lantern and ending screen |

## Hand it in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-game.ts` library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

```text
main.ts                  the hand-in program (Node 22)
serve.ts                 local static server for play-testing
vendor/makefun-game.ts   make.fun library, copied from the kit unchanged
game/
  index.html             page shell: scene, message bar, dialogue, inventory, win screen
  style.css              painted night-market styling
  src/main.js            boot, click/keyboard wiring, sound toggle, restart
  src/world.js           game state, hotspots, what each click does
  src/render.js          the painted SVG scene + UI sync
  src/dialogue.js        every spoken line
  src/sound.js           generated WebAudio bleeps (no audio files)
  src/shots.js           deterministic ?shot= states for the screenshots
screenshots/             4 real renders of the game's own code
transcripts/             build log of the session that built this entry
```

## License

MIT — see `LICENSE`.
