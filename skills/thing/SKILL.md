---
name: thing
description: Make a thing of a game's world the way an engineer and a modeller would - its job, the calculation behind each choice, its design as one data file with tests, a real object as reference, 2-4 shapes in 2D for the director to choose, its page, the model built by a script from the design, materials and detail, into the engine. Use in a game project for any asset - a machine, vehicle, building, room, piece of furniture, prop, weapon, tool, a family of variants, a sprite, or what a character wears ("design the", "model the", "a new asset", "a set of furniture", "draw it in 2D first"). Not for a whole level or stretch of play (skill scene).
---

# thing

A thing is thought out before it is drawn, drawn before it is modelled, and modelled from its design. One data file holds
its measures; the calculations, the drawings, the model, the scenes and the game's code read them from there. Each step
has something the director sees, and the next starts when they have answered.

Where a value comes from is marked in the work: *measured* (where), *decided* (the entry in `DECISIONS.md`), *art
direction*, or *to verify*.

Before making a piece, look for one that exists: bodies, cloth, animation, textures, models, sound and tools, with their
licences, are listed in `${CLAUDE_PLUGIN_ROOT}/docs/resources.md`. They are suggestions: take what fits the game, and read the licence on its page
on the day you take it.

## 1. What is decided

Read the thing's entries in `DECISIONS.md`, and those of what it touches (a room and the building around it, a chair and
the table it slides under), through the index, with the design or page each names. List them at the top of the work with
their states.

- A thing with an approved shape is developed from that shape; it is drawn anew only when the director asks.
- One in "Our proposal", "Open" or "To redo" starts from the side you name, with the reason.
- Two entries that disagree, or a decision that is missing, go to the director as a question.

## 2. Its job

Before any shape, a few lines on what the thing does where the game puts it: what it is for, who uses it and how, what
passes through it (people, light, water, power, cargo), what stands beside it. A thing sits along a path, beside a task,
inside a chain; the job is what the shapes are drawn from. When the game does not say, reason it out with the director.

## 3. The calculation behind each choice

A choice of engineering (how a vehicle climbs, how wide a corridor, how a roof sheds rain) reaches the director only after
it is computed, each option with its numbers. The calculation is a module beside the design, with tests; a hand estimate is
not a basis for a choice. A number the game needs and reality does not give (an invented figure of the setting, such as a ship's top speed) is written once, as
such, in the design, and every thing of the same kind uses it.

## 4. The design as data

One folder per thing under `design/<thing>/`, a Python package (worked example: `${CLAUDE_PLUGIN_ROOT}/templates/design/`):

- `<thing>.json`: the measures and the contents. An `about` that states the frame (which way x, y, z run, from where) and
  the units; a number taken from reality names its `source` beside it, and every other number is ours and listed in
  `arbitrary`, so a reader knows which numbers can change freely.
- `plan.py`: reads the json and works out what follows (where a point of the thing is, what fits inside, the variant asked
  for). Whoever draws, models or places the thing calls it.
- `test_plan.py`: that it holds together. For a building or a vehicle: every room inside the shell, no two overlapping,
  every doorway passable by a person, everything named with its use. For furniture: a person can sit, reach, pass.
- Two levels, the right amount to draw it well: the measures, and what stands in each part and what it is for. Not a
  system nobody will see.

**A thing that moves** is designed so that it would work: each joint with its axis and travel, what drives it, the limits,
with tests that nothing collides and that it stays balanced.

**A family** (chairs, sofas, kitchen units, doors) is one design with parameters and a list of variants: the variants share
what the hand touches and the maker's style, and differ enough to tell apart at a glance from where the player sees them.
Twenty variants of one good design are better than twenty designs.

A thing that already has a design is extended there: two files for one thing give two shapes that no test compares. A
design that depends on another one being worked on reads it through one function its owner keeps, never through its inner
parts.

Closed when the tests pass and the list is written of what in today's models and scenes does not yet follow the design.

## 5. A real reference

The shape follows today's real objects of its kind: a model, a photograph or a scan of a real one gives the defining view
(a chair's side, a boot's sole from above), traced as a smooth curve and brought to the game's size; the rest follows the
design's simple parts. Take what makes the shape right, never the scan's noise. A constraint of use (a camera that must see
past it, a pose that must hold it) does not bend the shape away from the real thing: the shape stays, and the constraint
becomes a measure for whoever places it.

The reference is found before the first drawing and shown with it. Shapes drawn from the measures alone, without one, are
the ones that come back rejected.

## 6. Shapes for the director to choose

- Drawn in 2D, as flat line drawings in an HTML page with exact geometry (arcs, ellipses, fillets, never straight segments
  through a few points for a round thing); views computed from one shape, so front, side and top agree.
- Two to four versions around the direction the director gave, the one they already saw first among them, with a
  recommendation. A direction in words ("like", "closer to") asks for versions, not for one result recorded as decided.
- Each version carries real detail (seams, ribs, handles, joints) and each family is drawn at one scale: outlines of plain
  blocks are judged as toys. A colour not chosen yet stays a neutral grey.
- Versions can be drawn in parallel by agents (`mango-gamedev:designer`), one thing each; the brief gives the thing's job, the facts it
  must draw right, the reference, and the page the director already liked whose style it follows. How agents share
  the work: `${CLAUDE_PLUGIN_ROOT}/skills/delivery/references/parallel-work.md`.
- The page is opened for the director with one line on what to choose, and deleted when they have chosen. The chosen shape
  goes into the design; the others leave the data, the pages and the tests in the same work.

## 7. Its page

Every asset has one page that says how it is, in the present tense: what it is for, its measures, its parts, where it is
used, its open points at the end only. No history, no questions at the top, no "decided by". It is written by a script from
the design, so it never disagrees with it, and it is looked at, at full width and at phone width, before the director sees
it.

## 8. The model

- Built by a script from the design, through `plan.py` (Blender: `${CLAUDE_SKILL_DIR}/references/blender.md`); the script writes no measure of
  its own. A number copied by hand into a model script is a second design that drifts.
- A check runs on the built model and prints what it measures; a test builds the model in a temporary folder and judges
  those prints against the design.
- Built so that it reads as made: no edge perfectly sharp, seams and fasteners where the real thing has them, no flat plate
  left flat and smooth (ribs, beads and grooves where a real part is stiffened or gripped, written in the design as
  details). Materials told apart by slot; glass and every transparent part a mesh of its own.
- **An assembly is as many pieces as it has jobs** (a fabric plate, a rigid pack, a collar), each with its own shape,
  material and colour, meeting along a line. One surface moulded over all of them reads as a single blob, and every fix of
  its smoothing breaks another place.
- **The raw form goes to the director before any detail**: the parts in place, plain, judged on what the thing will stand
  beside (a worn piece on its wearer, a chair at its table), never alone.
- Pictures from four sides and close-ups where it joins other things, looked at before anyone else sees them: a measure
  test written by whoever built the model can share its wrong convention.

Closed when the director approved the model from its pictures or in the game.

## 9. Materials and detail

Detail goes on what already works in play, tried on one place first. It comes from four sources, all by script:

1. Photographed textures (painted metal, wood, fabric, plaster) from CC0 libraries such as Poly Haven and ambientCG, each
   listed with its checksum and fetched by a script.
2. Materials written in code for what depends on the shape: wear on the edges hands touch, dirt in the corners.
3. Lettering and decals that say something true of the part, taken from the design.
4. Library objects for what is not worth drawing (small hardware, common props), where the design says they stand.

The pictures the director judges carry the real textures: a model in flat colour reads as plastic. Colours and wear follow
the art direction. Every piece from outside enters `ASSETS.md` with its licence.

## A 2D game

The same steps hold: the design is data, the shapes are chosen on a page, and the sprite or vector art is drawn by a
script from the design (an SVG or a sprite sheet written by code), or drawn by hand and listed in `ASSETS.md`. The 3D steps
are skipped, the reference and the director's choice are not.

## Characters

A game with people: `${CLAUDE_SKILL_DIR}/references/characters.md` before the first body.

## 10. Into the engine

The engine's skill (`web` or `unreal`) says how a model is brought in, kept in one library and imported only when it
changed. A thing that belongs inside another is seen there (a room inside its building), from outside, from inside and
walking round it, before the director sees it. The frame time is measured before and after (skill `delivery`).

## What the director sees, and when

- After §3: the options with their numbers.
- After §6: the 2D page with the shapes and the reference.
- After §7: the page.
- After §8: the raw form, then the model with its detail, in pictures or in the game, through skill `delivery`.
- Each time: one line on what to look at and which answer is needed; defects already seen are fixed before, not listed.
