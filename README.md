# Twin Market Mysteries

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ellenhuang-makefun/twin-market-mysteries/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ellenhuang-makefun/twin-market-mysteries/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Competition link: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400

A spot-the-difference game with three hand-painted scenes, drawn entirely in
canvas code — no image files, no libraries, no network. Open
`game/index.html` in a desktop browser and play offline.

## The scenes

1. **Night Market** — lanterns, noodle stalls, fruit piles and a cat that
   cannot decide on its coat colour.
2. **Harbor Dawn** — a sailboat, a lighthouse, gulls and a very suspicious
   fish sign.
3. **Mountain Teahouse** — mist, koi, cranes and a teapot with a secret.

Each scene hides exactly **10 differences** between the original picture and
its twin: colours change, objects vanish, signs rewrite themselves, flags
flip with the wind.

## How to play

- Click either picture to mark a change. A gold ring with a check badge
  appears on **both** pictures, and the counter drops: *Found 4/10 · 6 remain*.
- A wrong click costs 25 points and counts as a mistake.
- **Hint (H)** pulses a ring around one unfound change, 3 per scene, −50 points.
- Keyboard: **WASD / arrows** move the ring, **Enter** marks, **Tab** switches
  picture, **R** restarts the scene.
- Finish a scene for 1–3 stars based on time and mistakes, then move on to
  the next scene. Stars are kept on the scene tabs.

## Layout

- `game/index.html` — page and HUD
- `game/src/style.css` — layout and styling
- `game/src/art-helpers.js` — shared canvas painting helpers
- `game/src/scene-market.js`, `scene-harbor.js`, `scene-teahouse.js` — one
  painting routine per scene; the twin flips ten named objects
- `game/src/levels.js` — scene list and the ten difference spots per scene
- `game/src/audio.js` — synthesized sound effects
- `game/src/game.js` — state, markers, hints, keyboard and mouse input
- `main.ts` — copies `game/` and `screenshots/` to the output directory and
  writes `dossier.json` with the vendored kit builder
- `screenshots/` — four real renders of the game

## Run the entry program

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. Built for the make.fun spot-the-difference bounty.
