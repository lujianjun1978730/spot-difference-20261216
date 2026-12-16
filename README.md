# Lantern & Lens — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/lujianjun1978730/spot-difference-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/lujianjun1978730/spot-difference-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

An entry for the make.fun bounty [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

Eight painted places, each shown twice — near-identical, except for nine
sneaky changes. A crescent moon fills in over the **Lantern Night Market**,
the turtle turns around in the **Coral Aquarium**, the station clock jumps
at **Snowpeak Station**, a butterfly changes its wings in the **Glasshouse
Garden**, the parrot leaves **Treasure Cove**, Earth's continents rearrange
above the **Lunar Outpost**, the sleeping cat vanishes from the **Chapter &
Cup Café**, and the windmill blades turn at the **Harvest Fair Farm**.
72 differences in all: things missing, things extra, colours swapped, signs,
prices and clocks altered, counts changed, directions flipped, patterns
re-drawn.

Click a difference in **either** picture and it is ringed with a tick on
**both**; the big counter in the HUD always says how many are left to find.
Play **Timed** to beat the clock (wrong clicks cost five seconds) or switch
to **Zen** for no clock at all. Protect your streak — each find in a row is
worth more — spend your three hints wisely (a hint pulses rings around a
hiding place), and open the magnifier lens to zoom in at 1.8x. Finish fast
and clean for three stars, unlock the next scene on the campaign map, chase
a best score that persists between visits, and collect all eight
achievements, from First Find to Grand Spotter.

## How to play

- **Mouse** — click a difference in picture A or picture B.
- **H** hint · **L** magnifier lens · **P** pause · **M** mute ·
  **A** achievements · **?** help.
- **Keyboard only** — arrow keys move the ring, **Tab** switches picture,
  **Enter** guesses. On the campaign map, **1–8** start a scene and
  **T** switches between Timed and Zen.

Every scene is drawn in code on a canvas — the two pictures are the same
painting with each difference switched on or off, so they can never drift
apart anywhere else — and all sound is synthesized with WebAudio. The game
is static files with no network requests and no external assets; progress
(unlocked scenes, stars, best scores, mode, achievements) is kept in
`localStorage`.

## Run it

```sh
node serve.ts          # serves game/ — open the printed address
```

Or serve `game/` with any static file server and open `game/index.html`.
Deterministic screenshot presets: `?shot=cover|lens|map|victory&seed=7`
(mid-play states with markers found, several differences still hiding, and
the remaining counter in the HUD; the map preset shows the campaign, the
victory preset a finished scene).

## Hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored `vendor/makefun-game.ts` library, copied unchanged from the kit.

## Layout

- `game/index.html`, `game/styles.css` — the page shell
- `game/src/scenes.js` — the eight scenes and their 72 differences
- `game/src/art.js` — shared canvas painting helpers
- `game/src/main.js` — game state, HUD, campaign map, modes, achievements,
  input, overlays
- `game/src/audio.js` — synthesized WebAudio sound effects
- `game/src/shots.js` — deterministic screenshot presets
- `screenshots/` — real renders of the game (cover first)
- `shots.json` — which preset each screenshot was taken from

MIT licensed; see `LICENSE`.
