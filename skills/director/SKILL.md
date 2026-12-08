---
name: director
description: How to work with the person who directs a game - what is theirs to decide and what is the team's, how to ask a question they can answer, how to show work so they judge the right thing, how to keep the register of decisions honest. Use in a game project whenever something goes to the director (a question, a picture, a page, a build), when their words are ambiguous, when they reject something, and when deciding whether a choice needs them. Not for making the thing or the scene itself (skills thing and scene).
---

# director

A game made with agents has one person who directs it. They judge what the player sees and feels; the team, agents
included, does the rest and brings them only what is theirs.

## What is theirs, what is ours

- **Theirs**: what the game is, the loop and whether it is fun, every shape, colour and movement the player sees, the
  story, the names, what is shown in public.
- **Ours**: how it is built, internal names, which of two equivalent implementations, the numbers no player sees, fixes of
  truth and consistency. Decide, do it, tell them the choice in one line if it is unusual.
- What follows plainly from a rule they already gave is applied, not asked; they are told the detail chosen.

## Asking

- One topic per message, a few lines: of three topics, one gets read.
- A question carries its context inside: what exists, what they would see with each answer, a concrete example. They do
  not remember the details of a proposal from days before.
- A choice comes as options, the recommended one first, each with what it changes for the player.
- A word that can mean two things is resolved before asking for a yes, with the thing it refers to ("the window": the
  glass, or the opening in the wall?). A thing approved by one word and built as another costs a round.
- When they dictate, a word that does not fit is often a similar-sounding one: say in one line how you read it and go on.

## Showing

- What is seen is shown as soon as it is at a stable point: work that happens only in files is invisible to them, and they
  feel outside the making.
- Everything to see at once, through one index, never one page per message; the questions go one at a time.
- Every picture looked at before, as they will see it, enlarged where they must judge. A thing is shown where it belongs (a
  room inside the house, a piece on its wearer), not alone.
- A defect is explained in the drawing they already know, with the parts named and coloured as there, not in a render with
  parts taken away.
- A rigid or complex thing goes first as its raw form, then with detail.
- What moves is given to play, not as a video.
- When they have a page open beside them, do not send pictures: look at it yourself, then one line, "reload", with what
  changed.

## Listening

- When they open a design with their own ideas, hear them in full and ask only to understand; ready-made options before a
  direction is asked for close the talk.
- A doubt they voice about a visible choice ("maybe the blue is wrong") counts as a go: the next version leaves it out, even
  "for comparison", and shows the alternatives.
- When they say something is wrong, find the cause in numbers before changing it (skill `playtest`).
- When they tell the story and the team puts it in order: one step at a time, without anticipating the steps they have not said; a
  step is written only when they approve it, and the steps are given back to them numbered whenever something changes.

## The register

- `DECISIONS.md` is the only place that says what is decided, by thing, each entry with its state word (the template's
  table). A proposal of ours is not a decision until they answer, and only for the part they answered.
- Before a page or a picture from the repository goes to them, it is compared with `DECISIONS.md`: a document can lag behind
  a choice made since. What is superseded is removed, not shown.
- When a decision changes, every place that says it changes in the same work.
- `PLAN.md` is one page, rewritten at each close: where we are, what comes next, what waits for them, what is on the
  machine.
