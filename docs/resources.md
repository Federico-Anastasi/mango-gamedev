# Where to start from

Bases and tools worth taking before making anything: suggestions, not requirements. A game takes what fits it, and writes
each piece it takes into its `ASSETS.md` with author and licence. Licences change: read the page on the day you take
something. The terms below were read in December 2026.

**●** marks what we have used while building games with this method. The others are well-known sources we have not tried.

- [Open, for any engine](#open-for-any-engine): [bodies](#bodies), [clothes](#clothes), [animation](#animation),
  [models and textures](#models-and-textures), [sound and voices](#sound-and-voices), [fonts and icons](#fonts-and-icons),
  [tools](#tools)
- [For Unreal](#for-unreal)

# Open, for any engine

| Licence | In a game you sell |
|---|---|
| CC0 | Anything, no credit. The easiest choice. |
| CC BY | Yes, naming the author in the game. |
| CC BY-SA | Your adaptations carry the same licence. |
| CC BY-NC | No. |

## Bodies

| What | For | Licence | Good to know |
|---|---|---|---|
| ● [MPFB](https://static.makehumancommunity.org/mpfb.html) ([source](https://github.com/makehumancommunity/mpfb2)) | Human bodies in Blender | Assets CC0; the add-on's code GPL-3 (a tool you use, not something you ship) | MakeHuman inside Blender |
| [Mixamo](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html) | Ready characters and automatic rigging | Free with an Adobe account, royalty free | Ship them inside the game, not as files to download |

## Clothes

The chain that works: a sewing pattern, then a cloth simulation that drops it on your character's body.

| What | For | Licence | Good to know |
|---|---|---|---|
| ● [GarmentCode](https://github.com/maria-korosteleva/GarmentCode) | Sewing patterns written from body measures | MIT | Its own simulator ([this fork of Warp](https://github.com/maria-korosteleva/NvidiaWarp-GarmentCode)) is for research only: drape what you ship with another |
| ● [Newton](https://github.com/newton-physics/newton), Style3D solver | Drops the pattern on the body | Apache-2.0 | Built on [Warp](https://github.com/NVIDIA/warp) (Apache-2.0); quick on an NVIDIA card |

The procedure and its traps: [characters](../skills/thing/references/characters.md).

## Animation

| What | For | Licence | Good to know |
|---|---|---|---|
| ● [Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html) (Quaternius) | A humanoid skeleton with ready clips, light enough for the web | CC0 | Hand-made clips: compare a walk or a jog with a person's |
| [Mixamo](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html) | A large catalogue of motion-captured clips | Royalty free | |
| [100STYLE](https://zenodo.org/records/8127870) | Motion capture of locomotion in many styles | CC BY 4.0 | Raw data: you retarget and cut it |

## Models and textures

| What | For | Licence | Good to know |
|---|---|---|---|
| ● [Poly Haven](https://polyhaven.com) | Photographed textures, rocks, plants, skies | CC0 | Large files: fetch by script with checksums |
| ● [ambientCG](https://ambientcg.com) | Materials: metal, plastic, leather, fabric, rubber | CC0 | |
| ● [Sketchfab](https://sketchfab.com) | A scan of a real object, as the reference of a shape | Per model: CC0 or CC BY | |
| [Kenney](https://kenney.nl/assets) | Low-poly kits and 2D art, good for the first playable stretch | CC0 | |
| [Quaternius](https://quaternius.com) | Low-poly models, many rigged | CC0 | |
| [Blendkit](https://www.blendkit.com/docs/licenses/) (formerly BlenderKit) | Models and materials inside Blender | Royalty free or CC0 | |
| [NASA 3D Resources](https://science.nasa.gov/3d-resources/) | Real spacecraft and instruments | Generally free of copyright; [rules of use](https://www.nasa.gov/nasa-brand-center/images-and-media/) | |
| [OpenGameArt](https://opengameart.org) | Mixed art and audio | Per item | |

## Sound and voices

| What | For | Licence | Good to know |
|---|---|---|---|
| ● Sounds synthesised by your own script | Machines, wind, steps, interface: noise, filters, resonances | Yours | |
| [Sonniss GDC bundles](https://sonniss.com/gdc-bundle-license/) | Professional sound effects | Royalty free, no credit | |
| [Freesound](https://freesound.org) | Any single sound | Per sound: CC0, CC BY or CC BY-NC | |
| [Kenney audio](https://kenney.nl/assets) | Interface and game effects | CC0 | |
| [Incompetech](https://incompetech.com/music/royalty-free/licenses/) | Music | CC BY, or a paid licence without credit | |
| [Kokoro](https://github.com/hexgrad/kokoro) | Spoken lines generated on your own computer | Apache-2.0 | |

## Fonts and icons

| What | Licence | Good to know |
|---|---|---|
| [Google Fonts](https://fonts.google.com) | Mostly the [Open Font License](https://openfontlicense.org) | Keep the licence file with the font |
| [game-icons.net](https://game-icons.net) | CC BY (a few public domain) | Credit the authors in a menu |

## Tools

- ● [Blender](https://www.blender.org) (GPL): models built by script; what you make with it is yours. Its
  [traps](../skills/thing/references/blender.md).
- ● [Babylon.js](https://github.com/BabylonJS/Babylon.js) (Apache-2.0): the renderer of the `web` guide.
- ● [wasm-bindgen](https://github.com/wasm-bindgen/wasm-bindgen) (MIT or Apache-2.0): rules written in Rust, run in the page.
- ● [glTF-Transform](https://github.com/donmccurdy/glTF-Transform) (MIT), [meshoptimizer](https://github.com/zeux/meshoptimizer)
  (MIT), [KTX-Software](https://github.com/KhronosGroup/KTX-Software) (Apache-2.0): small geometry and textures.
- ● [Playwright](https://github.com/microsoft/playwright) (Apache-2.0): pictures and frame times without a window.
- [Havok for Babylon](https://www.npmjs.com/package/@babylonjs/havok) (MIT package) or
  [Rapier](https://github.com/dimforge/rapier) (Apache-2.0): physics.
- [Recast](https://github.com/recastnavigation/recastnavigation) (zlib): paths for characters.

# For Unreal

| What | For | Licence | Good to know |
|---|---|---|---|
| ● [MetaHuman](https://www.metahuman.com/license) | Realistic people with face rig | Part of the [Unreal licence](https://www.unrealengine.com/eula/unreal), free under $1M revenue | Made in Unreal; usable in other engines |
| ● Chaos Outfit Asset, built into Unreal | Turns a draped garment into an outfit that resizes to other MetaHumans | Unreal licence | To rebuild an outfit, delete it and make it anew |
| ● [Game Animation Sample](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-animation-sample-project-in-unreal-engine) | Walking, running, traversal with motion matching | [Fab Standard](https://www.fab.com/eula) | Retarget to your character |
| ● [Lyra Starter Game](https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine) | Rifle and pistol sets: moving, aiming, firing, reloading | Fab Standard | |
| ● [Fab](https://www.fab.com), Megascans included | Scanned props, vegetation, MetaHuman clothing ready made | Fab Standard, per listing | Not to be handed out as loose files, which is how a web page serves its models |
| [Epic's plugin for Claude Code](https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin) | Drives the live editor | MIT | |
