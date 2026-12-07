# lumen-9-the-last-signal — LUMEN-9: The Last Signal

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/IndraaLesmana/lumen-9-the-last-signal/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/IndraaLesmana/lumen-9-the-last-signal/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An original offline 2D hand-painted sci-fi point-and-click adventure built for make.fun's *Make the best point and click game* bounty. Guide **Lumi**, a small companion robot stranded inside Observatory Lumen-9, to thaw the cryo-locker, recover the Fusion Core, and transmit the rescue signal into Sector Lyra-742.

## Gameplay & Puzzle Features

- **Atmospheric 2D Observatory**: Layered original SVG artwork with an arched brass dome, nebula sky, floating dust motes, and volumetric lighting.
- **4 Interactive Hotspots**:
  - **Brass Star Telescope**: Reveals the rescue relay frequency (`7 - 4 - 2`) and yields the **Prism Lens**.
  - **Cryo-Power Locker**: Sealed in cryogenic frost; thaw it by focusing the observatory sunbeam with the **Prism Lens** to retrieve the **Fusion Core**.
  - **ORION-7 Archivist**: Holographic AI NPC with contextual dialogue that remembers your progress.
  - **Emergency Signal Beacon**: Install the **Fusion Core**, align the **Beacon Harmonic Tuner** to `7 - 4 - 2`, and fire the distress beam to trigger the ending.
- **Inventory & Feedback**: Bottom inventory strip, contextual cursor hover tags, and procedural Web Audio API sound effects (100% offline, zero external requests).

## Controls

- **Mouse**: Hover hotspots for contextual actions, click to walk Lumi and interact; click an inventory item to select it and use it on a hotspot.
- **Keyboard**: `ArrowLeft` / `ArrowRight` or `A` / `D` to walk, `1`–`4` to interact with hotspots, `Space` / `Enter` to advance dialogue, `M` to toggle audio, `R` to restart.

## Screenshots

| Observatory Deck | ORION-7 & Inventory |
| :---: | :---: |
| ![Observatory Start](./screenshots/1-observatory-start.png) | ![ORION-7 and Inventory](./screenshots/2-orion-and-inventory.png) |

| Beacon Harmonic Tuner | Signal Restored Ending |
| :---: | :---: |
| ![Beacon Tuner](./screenshots/3-beacon-tuner.png) | ![Signal Ending](./screenshots/4-signal-ending.png) |

## Run it

Requires **Node.js 22.18+** and a desktop browser (such as Chrome).

```sh
# Play locally in browser (http://localhost:8080)
node serve.ts

# Generate submission output and dossier.json
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

Licensed under the [MIT License](./LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
