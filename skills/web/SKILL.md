---
name: web
description: The engine guide for a 3D game in the browser with the Mango Gamedev method - Babylon.js drawing (WebGPU with a WebGL2 fallback), TypeScript, Vite and bun, the rules in Rust compiled to WebAssembly (or in tested TypeScript for a small game, or the same C++ as an Unreal game through Emscripten), models from Blender as glTF, quality levels the page measures and chooses, Playwright pictures and frame times, phones. Use when setting up, building, measuring or debugging a browser game ("Babylon.js game", "the game in the browser", "WebGPU", "the game is slow on the phone"). Read with skill game-start for a new web game. Not for a game in Unreal Engine (skill unreal).
---

# web

The stack this method uses for games in the browser, and what makes it work.

Libraries, assets and animation that work in the browser, with their licences: `${CLAUDE_PLUGIN_ROOT}/docs/resources.md`.

## The stack

- **Babylon.js** draws: WebGPU when the browser has it, WebGL2 otherwise, the same scene for both. It has instances, shadows,
  glTF, physics and Gaussian splats (`.ply`, `.splat`, `.spz`, `.sog`) built in.
- **TypeScript, Vite, bun**: `bun run dev` for the page, `bun run build` for `dist/`, `bun test` and `bunx tsc --noEmit`.
- **The rules in Rust**, compiled to WebAssembly with `wasm-bindgen` (`--target web`), in a crate of their own with
  `cargo test`: pure, deterministic (a seed, a fixed step), knowing nothing of the drawing. A game that also exists in Unreal
  keeps its rules in C++ and compiles the same files with Emscripten, so both games run the same code and numbers. A small
  game with light rules (no thousands of objects, no heavy search) can keep them in TypeScript, in a module of their own
  with `bun test`, under the same conditions: pure, deterministic, nothing of the drawing.
- **Models** from Blender scripts (skill `thing`), exported as glTF binary, compressed by a script (gltf-transform: meshopt
  geometry, KTX2 textures) into the page's assets.

## Between Rust and the page

- One call per frame across the boundary, never one per object: `frame(elapsedMs)` steps the rules (a game's input becomes
  more arguments of that one call), and the page reads positions or ready-made instance matrices through `Float32Array`
  views on the module's memory. Views are rebuilt when `memory.buffer` changes (the memory grew).
- The page keeps no copy of the rules' numbers; tuning the page needs (sizes, speeds) is written by a script from the rules
  into a JSON the page loads, and a test fails when the two differ.
- `wasm-bindgen` CLI and the crate must be the same version (`cargo update -p wasm-bindgen --precise <cli version>`).
- Release profile for the rules: `opt-level = 3`, `lto = "fat"`, `codegen-units = 1`, `panic = "abort"`, then `wasm-opt -O3`.
  The rules of a small game compile to tens of kilobytes.

## Babylon traps

- Importing only `glTFFileLoader` does not register the glTF 2.0 loader: import `@babylonjs/loaders/glTF/2.0/glTFLoader` too,
  or loading fails with "Unsupported version: 2.0".
- `Mesh.clone()` shares the geometry, and thin-instance buffers live on the geometry: a clone given its own thin instances
  overwrites the original's. Call `makeGeometryUnique()` on the clone first. Nothing warns.
- A glTF with several materials loads as several meshes under a root; merge them with `Mesh.MergeMeshes(..., true, ..., true)`
  (multi-material) before instancing. In Babylon's default left-handed scene the loader mirrors the model under its root, and a mesh merged from there comes
  out inside out, which a double-sided material hides as wrong lighting: set `scene.useRightHandedSystem = true`, and export
  materials single-sided so that a turned face shows at once.
- Thousands of copies of one model: thin instances, matrices uploaded in one buffer per frame
  (`thinInstanceBufferUpdated`). Static scenery: merged and frozen (`freezeWorldMatrix`, frozen materials).
- Gaussian splatting is not in the default import set; import it explicitly.
- Screen-space ambient occlusion is expensive on phones: bake occlusion into the textures instead.

## Quality levels

A page that must run on a phone and on a desktop card has levels (for example `minimal`, `low`, `medium`, `high`), each made
by taking things away from the highest: texture size, how far small things are drawn, which things cast shadows, shadow
cascades, the edge filter, bloom, the tallest picture drawn. The address chooses one for a measure (`?quality=low`,
`?with=bloom:0` to change one setting).

Without one, the page loads the lightest level, measures a few seconds of frames, predicts the next level from what each
costs next to the lightest (ratios measured, not guessed), tries the highest that should fit under a frame target, measures
again, and keeps the result for a day. Every level and its measured cost is written in one page of the project.

## Pictures and frame times without a window

Playwright drives the page; `${CLAUDE_SKILL_DIR}/skeleton/tools/measure.ts` does it (it
serves `dist/`, waits for the ready signal, measures frames, takes a picture). On Windows:

- Use the full Chromium (`channel: "chromium"`): its headless shell lacks `dxcompiler.dll`, and WebGPU cannot create a
  device there.
- Arguments: `--enable-unsafe-webgpu --enable-features=WebGPU,Vulkan --use-angle=d3d11 --ignore-gpu-blocklist
  --disable-gpu-vsync --disable-frame-rate-limit`, so frame times are the work's and not the display's.
- To pick one of several graphics cards: `--use-adapter-luid=0,<low part of its LUID>` (the LUIDs are listed under
  `HKLM\SOFTWARE\Microsoft\DirectX`, and change at reboot). Check which card WebGPU got with
  `navigator.gpu.requestAdapter()` before trusting a measure.
- The page sets a ready signal after its first real frame; the tool waits for it, then measures frames with
  `requestAnimationFrame` for a fixed time, and reports median and 99th percentile with the run-to-run spread. A page
  error stops the wait at once and is printed (a load-time exception otherwise looks like a hang).
- `render_game_to_text()` and `advanceTime(ms)` (skill `playtest`) bring the game to a known moment for a picture.
- Pictures are taken at a phone's width as well as a desktop's, and looked at.

## Phones

- A phone game is designed for touch from the first day: the gesture that is the game is tried with a finger, not a mouse.
- WebGPU needs a secure context: a phone opening the page on the home network over plain http gets WebGL2. To try a build on
  a phone, serve `dist/` on the local network and open the address; WebGL2 is what most phones run anyway.
- iPhones close pages that take too much memory and reload them: watch the memory of textures and buffers, and keep the
  first load small (portals lose players for every extra megabyte).
- A test on the real phone is needed before a release: the browser on the desktop does not show the phone's limits.

## A new web game

1. Copy `${CLAUDE_SKILL_DIR}/skeleton/` into the game's folder: the rules crate with its tests, the page with Vite and
   Babylon, the bridge (one call per frame), one model built from its design, the ready signal, the state as text, the clock
   and the measure. It holds no game: its README has the commands, and its block goes when the first thing arrives.
2. The picture tool and the frame measure, run once before anything else is built.
3. Models from the designs through Blender to compressed glTF, by one command that redoes only what changed.
4. Quality levels when there is something to turn down; until then, one.
