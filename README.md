<p align="center">
  <img src="docs/images/banner.png" alt="mango gamedev: make games with Claude, directed by you" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue"></a>
  <img alt="A Claude Code plugin" src="https://img.shields.io/badge/Claude%20Code-plugin-d97757">
  <img alt="Engines: web and Unreal Engine 5" src="https://img.shields.io/badge/engines-web%20%C2%B7%20Unreal%20Engine%205-2cc4b4">
  <img alt="Models built by script in Blender" src="https://img.shields.io/badge/models-built%20by%20script-1f1f2e">
</p>

<p align="center">
  <b>One person directs the game. Claude and its agents design, model, build and test it, without drifting.</b>
</p>

<p align="center">
  <img src="docs/images/showcase-cover.jpg" alt="A grounded shuttle trailing smoke in a desert at sunset, a person in a suit and helmet watching from a rise in the foreground" width="100%">
</p>

<p align="center">
  <a href="#made-with-it">Made with it</a> ·
  <a href="#how-a-game-is-made">How a game is made</a> ·
  <a href="#get-started">Get started</a> ·
  <a href="#what-is-inside">What is inside</a> ·
  <a href="#where-to-start-from">Where to start from</a> ·
  <a href="#why-these-choices">Why these choices</a>
</p>

Mango Gamedev is a method for making games with Claude Code, packaged as a plugin. You bring the idea and judge what you
see; Claude does the work. What keeps that work from drifting over weeks is the method: what is decided lives in one
register, every thing of the world is designed once as data and everything else reads it, and nothing reaches you before it
has been checked and looked at. It works for a game in Unreal Engine or in the browser, and a new game can start from it
alone.

## Made with it

From one game in development. Each machine, building and piece of gear is first worked out on paper: drawings written by scripts from its design data,
with real measures. Then it is modelled by script and brought into the engine.

<p align="center">
  <img src="docs/images/showcase-crane.jpg" alt="A cargo crane that lands and takes off: its front view as a blueprint with measures, and the finished model on a landing pad" width="100%">
  <br>
  <sub><b>A cargo crane.</b> Twenty metres tall, drawn and then built.</sub>
</p>

<p align="center">
  <img src="docs/images/showcase-ship.jpg" alt="A transport ship over a kilometre long: a labelled side view, and the model against the stars" width="100%">
  <br>
  <sub><b>A transport ship, 1.3 km long.</b> Dust shield, tanks, radiators and engine, each in its place.</sub>
</p>

<p align="center">
  <img src="docs/images/showcase-shuttle.jpg" alt="A shuttle: a fusion engine cut along its axis beside the three nozzles of the model, and a deck plan beside one of its rooms" width="100%">
  <br>
  <sub><b>Its shuttle.</b> One engine cut along its axis and the three nozzles at the tail; a deck plan and a room aboard.</sub>
</p>

<p align="center">
  <img src="docs/images/showcase-robot.jpg" alt="A four-legged robot: seen from above and one leg with the travel of its joints, beside two renders of the model" width="100%">
  <br>
  <sub><b>A four-legged robot.</b> Its balance seen from above and the travel of the leg's joints, worked out before the model moves.</sub>
</p>

<p align="center">
  <img src="docs/images/showcase-gear.jpg" alt="A rifle and a helmet with its pack: technical drawings beside the finished models" width="100%">
  <br>
  <sub><b>What the character carries.</b> A rifle part by part; a helmet and pack drawn on the character's measured body.</sub>
</p>

<p align="center">
  <img src="docs/images/showcase-drawings.jpg" alt="Three drawings: a six-wheeled rover with its crew seated inside, a small fusion reactor, and the pipes and cables of an outpost" width="100%">
  <br>
  <sub><b>More drawings.</b> A rover with its crew seated in it, a small reactor, the water, oxygen and power lines of an outpost.</sub>
</p>

<p align="center">
  <img src="docs/images/showcase-village.jpg" alt="A village of domes and cabins: its plan from above, and the village in the engine" width="100%">
  <br>
  <sub><b>A village.</b> The plan says where each building stands and what it is for; the level is written from it.</sub>
</p>

<p align="center">
  <img src="docs/images/showcase-dance.gif" alt="Five characters in suits and helmets of different colours dancing together in the desert" width="100%">
  <br>
  <sub><b>And they dance.</b> The same suit in five liveries, with its helmet and pack, moving in the engine.</sub>
</p>

The drawing and model scripts behind these pictures belong to that game. The plugin brings the method and the templates;
each game writes the tools for its own things.

## How a game is made

1. **The idea on one page**, in your words: what the player does, why they come back, on what device.
2. **The first playable stretch with rough shapes**, played by you until it is fun. Nothing gets detail before that.
3. **Every thing designed as data** (a chair, a building, a vehicle) with its measures and tests that it holds together.
4. **A real reference, then 2D shapes to choose from**, then the 3D model built by a script from the design.
5. **Scenes drawn as movement and time first**, then the still image, then played.
6. **Checks before anything is merged or shown to you**: the decisions compared, every picture looked at, the frame time
   measured against before, a blind reviewer.

## Get started

In Claude Code, opened in your game's folder (empty or not):

```
/plugin marketplace add Federico-Anastasi/mango-gamedev
/plugin install mango-gamedev@mango-gamedev
```

Then run `/mango-gamedev:game-start`, or just describe the game you want to make. It hears the idea, writes it on one page,
sets the project up (`DECISIONS.md`, `PLAN.md`, `ASSETS.md`, `CLAUDE.md`) and takes you to a first stretch you can play.
From then on every session in that folder loads the method by itself (its `DECISIONS.md` carries a mark that says so), and the other skills come in when the work needs
them: an asset, a level, a playtest, the checks before showing you something.

You need Node.js on the path (the session-start hook runs with it), Python 3.10 or later for the designs, Blender for 3D
models and Git LFS for their sources; each engine guide names its own tools (the web one: bun and Rust). For Unreal, add Epic's plugin for Claude Code
(`unreal-engine-skills-for-claude-code`, in the official marketplace), which lets Claude act on a live editor.

For a team, put this in the game's `.claude/settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "mango-gamedev": { "source": { "source": "github", "repo": "Federico-Anastasi/mango-gamedev" } }
  },
  "enabledPlugins": { "mango-gamedev@mango-gamedev": true }
}
```

## What is inside

| Skill | Use it to |
|---|---|
| `game-start` | start a game: the idea on one page, what exists already, the project set up, the first playable stretch until it is fun |
| `thing` | make any asset like an engineer and a modeller: its job, the calculation, the design as data, a real reference, 2D shapes, the model by script, materials, into the engine |
| `scene` | make a level or a stretch of play: the movement drawn in 2D with a timeline and approved before anything is built |
| `playtest` | have the game played, by agents through the state it exposes and a clock they can advance, and by you |
| `delivery` | run the checks before a merge and before showing anything |
| `director` | set how Claude works with you: what is yours to decide, how it asks, how it shows |
| `web` | build for the browser: Babylon.js, rules in Rust compiled to WebAssembly, models from Blender, phones |
| `unreal` | build in Unreal Engine 5: levels by script, the engine without a window, MetaHuman, the traps |

With them:

- **Two agents**: `reviewer` (blind, read-only review of a change) and `designer` (draws the 2D versions of one thing).
- **Templates**: the register of decisions with its state words, the one-page plan, the assets and their licences, the
  project's `CLAUDE.md`, and a worked design of a thing with its tests.

A Claude Code plugin cannot bring a `CLAUDE.md` or rules into your project, so the method is laid out this way:

| What | Where | When Claude reads it |
|---|---|---|
| The rules that always hold | [`METHOD.md`](METHOD.md), one page | every session of a game that uses it, through the session-start hook |
| The procedures | `skills/` | when the work matches a skill's description, or when you name it |
| The traps of a tool or an engine | the references of `thing`, and the `web` and `unreal` skills | when the skill that needs them runs |
| What belongs to your game alone | your project's `CLAUDE.md` and `DECISIONS.md` | every session, as any project's files |

## Where to start from

You do not have to hunt for material again. [**docs/resources.md**](docs/resources.md) lists the bases and tools worth
taking, with links and licences: bodies and faces (MetaHuman, MPFB), clothes (GarmentCode, Newton),
animation (Epic's samples, Quaternius, Mixamo), textures and models, sound and voices, fonts, and the tools of each engine.
Claude reads it when it is about to make something. They are suggestions: your game takes what fits it.

## Why these choices

- **Gameplay before detail**, because detail on something that does not play yet is the work most often thrown away.
- **One design as data per thing**, because a number written twice (in a model and in the code) drifts, and a test can only
  check what is written once.
- **A real reference and 2D before 3D**, because shapes drawn from measures alone come back rejected, and a choice in 2D
  costs minutes where one in 3D costs hours.
- **Babylon.js with Rust rules for the web**: a light page, cheap frames, and a rebuild in seconds, so an agent can change,
  rebuild and look at the game hundreds of times a day.

## License

[MIT](LICENSE) for the plugin: its code, skills, templates and documents. The pictures in `docs/images/showcase-*`
come from a game in development and are not under that licence: all rights reserved.
