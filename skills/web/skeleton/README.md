# Web game skeleton

The technical base of a browser game, with no game in it: a floor and a block that turns. Copy this folder into the game's
and build on it.

| Folder | What it holds |
|---|---|
| `design/block/` | the block as data (`block.json`), what follows from it (`plan.py`) and the tests that it holds together |
| `models/make_block.py` | builds the block in Blender from its design |
| `rules/` | the rules, a plain Rust crate with tests: deterministic, a fixed step, no drawing |
| `page/` | Babylon.js, TypeScript and Vite; `page/wasm/` hands the rules to the browser, one call per frame |
| `tools/measure.ts` | loads the built page without a window, measures frame times and takes a picture |

## Needs

Python 3.10 or later, Blender, bun, Rust with the `wasm32-unknown-unknown` target, `wasm-bindgen-cli` in the version
`page/wasm/Cargo.toml` pins; `wasm-opt` is used when it is on the path.

## Commands

From this folder:

```
python -m unittest discover -s design -t .
cargo test --manifest-path rules/Cargo.toml
PYTHONPATH=. blender -b --factory-startup --python-use-system-env -P models/make_block.py -- "$PWD/page/public"
cd page && bun install && bun run build && bunx tsc --noEmit && cd ..
cd tools && bun install && bunx playwright install chromium && bun run measure.ts ../page/dist check --runs 1 --seconds 5
```

To open it: `cd page && bun run dev`, then http://localhost:5173. On Windows the folder given to Blender is a Windows path
(`cygpath -w "$PWD/page/public"` in Git Bash).

## What the page exposes

- `window.__ready` and `window.__readyAt` after the first drawn frame, `window.__backend` (`webgpu` or `webgl2`).
- `window.render_game_to_text()`: the state as JSON.
- `window.advanceTime(ms)`: runs the whole steps `ms` holds; from then on real time no longer moves the game.
  `?clock=script` starts with the clock already stopped.
