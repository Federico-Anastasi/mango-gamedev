# Characters and what they wear

The bases to start from (bodies, patterns, simulators, animation sets), with links and licences, are in the resources page that skill `thing` names.

Characters are the most expensive part of a 3D game. A game that can do without people (a builder, a game of machines, a
camera that is the player) saves most of this page. When it needs them, a character is built in layers, each from the best
base made for it, and each layer is measured and looked at before the next goes on.

## The layers

1. **Body and face** from a system made for game characters (Unreal's MetaHuman, or for other engines an open human
   generator such as MPFB, the MakeHuman add-on for Blender; check each licence for selling), never the engine's demo
   mannequin: a mannequin has plates, segmented joints and no face, and cloth dropped on it takes the plates' edges.
2. **Cloth** cut from sewing patterns (a parametric pattern library such as GarmentCode) and draped on that body by a cloth
   simulator whose licence allows commercial use, such as Newton's Style3D solver (GarmentCode's own simulator is for
   research only). The cut decides where each
   part ends; the simulator only drops it.
3. **Worn pieces with a shape of their own** (boots, gloves): from a package made for the body system when a free one
   exists, otherwise modelled from the shape of a real one (skill `thing`, §5).
4. **Rigid equipment** (a helmet, a pack): designed as data and built by script, like a machine.
5. **Into the game**: on the body's own skeleton, moved by animation sets made for it.

A worn piece is never derived from the body's own surface (no offset, shrink-wrap or slice of the skin): it copies the
anatomy and has no volume, seams or sole.

## The cut, before any drape

Think the garment through in three lines before the first round: what holds it (a jumpsuit hangs from the shoulders,
trousers from the waist), where each part ends (a measure of the body times a factor, plus an ease in centimetres,
computed and compared with the body before the round), and what stops each opening (an elastic cuff a little larger than
the limb's narrowest ring). A change of fit is a change of the cut, never a force added in the simulation.

The body for the drape stands as the pattern library's own reference bodies stand (arms down at their angle, legs straight
under the hips); it is compared with a reference body, front and side, with girths printed, before any garment work.

## A round, and when it counts

Each round is judged in order: the simulator's log (no self-intersection, every piece moved onto its limb, nothing still
moving at the end), the measures (hem heights, cuffs' distance off the limb, seams left open, left against right), then
close-ups where garments fail (the crotch from below, the collar from inside, the armpits, the cuffs). The same cut dropped
three times gives the same measures to the millimetre; a round that changes from run to run has a cause in the setup.

## Into the game

- Skin weights are given per position, never per render vertex: an engine splits a vertex along every UV seam and weights
  each copy alone, and a seam can open by centimetres in motion. They are checked in the game's own poses with the weights
  the game holds; a check with other weights or another pose proves nothing.
- The body under a garment loses what the garment hides, or skin comes through the cloth.
- A garment is one surface drawn from both sides; a shell with thickness shows its inside layer through folds.
- Landmarks are read on the body's surface (where the trunk narrows to the neck), not at a skeleton's joints, which each
  skeleton puts elsewhere.
- A worn piece is designed on the character's measured body as the game holds it, never on a figure drawn for the purpose.
- A gait is measured against a person at the same speed (the hips' rise and fall, the step's length, steps a second) before
  it is used: hand-made free libraries are often cartoons. Motion capture with terms that allow selling gives real ones.
- A piece is shown only after the close-ups, standing with the arms down and moving, judged on the dressed character.
