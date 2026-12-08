---
name: scene
description: Take a level, a scene, a room the player walks through or a stretch of play of a game from what is decided to the director's judgement in order - the decisions read, the scene's data with its tests, the movement drawn in 2D with a timeline and approved, the still image in the engine, the scene played, the frame from the game beside the approved image. Use in a game project when starting or resuming a level, a mission, the opening, a stretch of play ("a new level", "block out the level", "the opening scene"), before writing level or gameplay code. Not for a single asset the scene uses (skill thing).
---

# scene

Each step has something to show the director and starts when the one above is closed. The order is what keeps the play
fluid: the movement is approved before anything is built, and the things it uses are designed before they are modelled.

## 1. What is decided

Read in `DECISIONS.md` everything about the scene and what it touches (the place, the things in it, the scene before and
after), through the index. List the entries at the top of the work, each with its state. A scene with an approved form is
developed from it; one in "Our proposal", "Open" or "To redo" starts from the side you name, with the reason; two entries
that disagree go to the director as a question.

## 2. The scene's data, and the things it uses

- The scene's own design is data with tests, like a thing's: where the player starts and goes, what lights what, where the
  game restarts, the seconds of its timeline.
- Every thing the scene uses has its design first (skill `thing`). Write the list of what it needs that does not exist yet.
- A rule of the game that changes starts from a failing test.

Closed when the tests pass and the list of missing things is written.

## 3. The movement

The step that decides whether the game is fluid and pleasant; it comes before every detail. Drawn in 2D on one page (what
film and games call an animatic, kept as a drawing): the plan or the path with the way marked, and beside it a timeline of
how long each stretch lasts, what the player sees change, what they hear, what they do and with which control, where it ends
and what it continues into. A scene told as a moment is a stretch of a movement that does not stop; between two scenes there
is no cut unless the game has one.

A scene with characters who speak is drawn the same way, never left at "two people talking": where each stands and what
each is doing, the way of whoever arrives, every line on the timeline with its gesture.

A stretch the player plays says where they can fail, what happens then and from which point they restart. If the game has
no failure (a builder, a toy), the scene says what replaces it: the result the player sees and takes away.

Closed when the director has approved the movement; nothing is built before. Each thing in the drawing and in the words that
bring it to them has one clear name; a word that can mean two things is resolved before the question.

## 4. The still image in the engine

- The level is written by a script from the scene's data and the things' designs; models come from the game's one library.
- Pictures from the scene's cameras, taken by a command, with the frame time printed; on one part, only the cameras that
  matter. Every picture is looked at: a measure does not tell whether a thing floats, is seen from inside or is ugly. A dark
  or unreadable picture is not shown: the light is fixed first.
- A room stands inside the building it belongs to and is looked at from outside, from inside and walking round it. A place
  the player walks into is judged by the director walking round it in the game, not from still pictures.

The first viewable version goes to the director at once, with its defects in three lines; refining comes after.

## 5. The scene played

What must happen there is brought into the approved scene, not dressed on a rough copy apart. Every control used there for
the first time is shown on screen. A script walks the scene the way the player goes (along the scene's marked path, not in a
straight line), and the stretch's play reaches it from before and goes on after it without commands.

## 6. The frame from the game

A picture taken while the stretch is played, beside the approved image: posed figures are not the game, and a scene can be
beautiful still and wrong in play.

## 7. Delivery

With skill `delivery`.

## When a stretch is finished

1. It plays inside the approved scene, and the frame from the game beside the approved image is the same place.
2. Everything the approved movement says happens, with its sounds.
3. It is reached from the stretch before and leads to the one after without commands or cuts.
4. Controls are told when they are needed.
5. Failure, or what replaces it, happens where the page says.
6. It was played in the game, the frame time did not get worse, the tests pass.
