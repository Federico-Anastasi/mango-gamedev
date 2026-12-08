---
name: game-start
description: Start a new game with the Mango Gamedev method - hear the director's idea, write it on one page, look at what exists, set up the project's register, plan and commands, then build the first playable stretch with rough shapes and play it until it is fun, before any asset gets detail. Use when someone starts a game or a game prototype ("start a new game", "prototype this game idea", "the core loop", "find the fun"), or when an existing game project adopts the method. Not for adding a thing to a game that already plays (skill thing) or a level (skill scene).
---

# game-start

A game starts from a person's idea and ends, for this skill, with a first stretch that plays and is fun with rough shapes.
Everything after that is skills `thing`, `scene`, `playtest` and `delivery`.

## 1. Hear the idea

The person who brings the game is its director (skill `director`). Take the idea in full, in their words, and ask only to
understand it. While they are still describing it, collect: what the player does with their hands, why they come back, who
plays it and where (a phone on a train, a desk at night), what it must never become. Ready-made designs offered at this
point close the conversation; build the picture first.

Closed when you can say back, in five lines, what the player does and why it is fun, and the director agrees.

## 2. Look at what exists

Before designing, the games closest to the idea: what they are, how they sold or how many play them (with the source and
whether it is the maker's figure or an estimate), what players praise and what makes them stop. The result is a short
table and three lines on where this game differs. If nothing differs, say so: the director decides whether to go on.

## 3. One page

The design on one page, in the director's language, in `DECISIONS.md` under "The game" (template:
`${CLAUDE_PLUGIN_ROOT}/templates/DECISIONS.md`):

- **The loop**: the verb the player repeats, the goal it serves, what pushes back, how a round ends. A game without a goal
  says what replaces it (the result the player keeps and shows).
- **The first stretch**: the smallest piece of the loop that can be played from start to end.
- **The audience and the platform**: who, on what device, for how long at a time. A phone game is designed for touch from
  the first day.
- **Out of scope** for now, written down so it is not built by accident.

Each line carries its state word; what the director said is "Director's choice", what you proposed is "Our proposal".

## 4. The project

- `DECISIONS.md`, `PLAN.md`, `ASSETS.md` and `CLAUDE.md` copied from `${CLAUDE_PLUGIN_ROOT}/templates/` where they are missing; a file that exists
  keeps its content and gains the template's sections (in `DECISIONS.md`, the line that marks the method too). With that
  `DECISIONS.md` at the project's root, the method's principles load in every later session; in this one, read them now from
  `${CLAUDE_PLUGIN_ROOT}/METHOD.md`.
- The bases the first things will start from, picked from `${CLAUDE_PLUGIN_ROOT}/docs/resources.md` and written into `ASSETS.md` when they enter.
- A `design/` folder: one folder per thing, each with its data, its `plan.py` and its `test_plan.py`
  (`${CLAUDE_PLUGIN_ROOT}/templates/design/` is a worked example, run with `python -m unittest discover -s design -t .`).
- The engine: skill `web` or skill `unreal`, which says how the project is laid out, built, run and pictured on that engine.
  A browser game starts from the skeleton the `web` skill carries.
- The checks that will hold from now on: the design tests, the game's tests, and the way pictures of the game are taken
  without a window. Every command goes once into the project's `CLAUDE.md`, "Commands".
- Binary sources (`.blend`, textures, sounds) in Git LFS; generated models and builds out of git, rebuilt by a command.
- Saved games and shared creations as data with a version number and a function that brings each old version to the
  current one, never as engine objects.

Closed when the empty game builds, opens, and a picture of it is taken by a command.

## 5. The first playable stretch

Built with rough shapes: boxes, capsules, flat colours. Nothing in it gets detail.

- The rules of the game live in code with tests, separate from what draws them, and step deterministically (a seed, a
  fixed step), so that a test and a measured run play the same.
- The page or the game exposes its state as text and lets a script advance time (skill `playtest`), so agents can play it.
- What the player touches first is right before anything else: how the gesture feels (the snap, the sound, the undo, the
  camera) decides whether the game is fun, and it is tried by the director, not judged from pictures.

The director plays it (skill `playtest`). Changes go one at a time, each with one line on what it is meant to change; a
stretch is tried again only to check a change.

Closed when the director says the stretch is fun to play. Until then, no asset gets detail and no second stretch begins.

## 6. What comes next

The list of things the stretch uses (each made with skill `thing`), of the scenes around it (skill `scene`), and the next
stretch of the loop. It goes into `PLAN.md`, in order, with who does each.
