# Lanternfin Lake — Trophy Angler

[![make.fun](https://img.shields.io/badge/make.fun-best--fishing--game-orange)](https://make.fun/c/best-fishing-game-20261213-1200)

An original fishing game built for the [make.fun "Make the best fishing game" bounty](https://make.fun/c/best-fishing-game-20261213-1200) by [bexjeh](https://github.com/bexjeh).

One golden day on Lanternfin Lake, 06:00 to 20:00: aim with the mouse or arrow keys, hold and release SPACE to cast against the wind, sink the lure to each species' depth band, strike on the **!**, then play the line tension — hold to reel, release before it snaps, never let it go slack while the fish surges and leaps.

## Features

- 10 original species (Ember Minnow to the 8.0–24.0 kg Old King Sturgeon), each with weight range, coins/kg, depth band and rarity, all shown in the in-game table
- Cast power + angle meter, lure flight physics with wind, splashdown distance, sinking depth
- Bite timing window, reel tension mini-game with surges, leaps, line snaps and slack escapes
- Day clock with dawn / midday / sunset / night palettes; rare fish wake at dawn and dusk
- Catch counter, catch popup (species, kg, coins, rarity), full catch log and a tackle shop (rod / line / lure / bait upgrades) showing the day's value
- Streak combo (+12% per step), 5 daily goals, level + XP, particles, floating score text, screen shake
- WebAudio-synthesised sound (cast whoosh, splash, bite ding, reel clicks, catch chord) with mute
- Title screen, help, pause, day summary and restart

## Play

Open `game/index.html` in a desktop browser — static files only, no network, no build step. Or serve it:

```sh
python3 -m http.server 8080 --directory game
```

Controls: hold/release SPACE or mouse = cast power and reel · ↑ ↓ = aim angle · L = log & shop · P = pause · H = help · M = mute · R = restart day.

## Entry hand-in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` via the kit's `vendor/makefun-game.ts`, unchanged.

## License

MIT — see [LICENSE](LICENSE).
