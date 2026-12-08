---
name: delivery
description: The checks before merging work on a game into its main line and before giving the director something to look at or play - the diff read, the comparison with the decisions by someone who did not build it, build and tests, levels rewritten, every picture looked at, the frame time measured against before with a threshold from the noise, a blind reviewer, the honest card. Use in a game project after the work of one or more agents, before a merge, and before showing or opening a build for the director. Not for playing the game itself (skill playtest).
---

# delivery

Automatic tests measure what is easy to measure: a sound, a thing floating, a stutter all hide behind green tests. This
list covers what they do not; it is closed whole, and what could not be done is told to the director before, not after.

## Before merging

Work done by several agents at once follows `${CLAUDE_SKILL_DIR}/references/parallel-work.md`.

1. **The diff read**, an agent's too, against the merge base (`git diff base...branch`, three dots). After an automatic
   merge, look for the duplicates that give no conflict: a line written twice, two copies of the same point in a scene.
2. **The decisions taken while the work was open**: the entries of `DECISIONS.md` changed since the branch started, and
   the work follows them.
3. **Build, then the scenes and models brought up to date** for what changed, by the project's one command that knows the
   order.
4. **Tests**: the game's, the rules', and the design tests of the things touched. The outcome is read from each suite's
   own totals.
5. **The plays without a window** of the stretches touched finish without errors.
6. **The pictures looked at**: every picture of the stretches and things touched, opened by whoever merges.
7. **The frame time against before** (below).
8. **A blind reviewer** (agent `mango-gamedev:reviewer`) on what changed; each finding is verified before it is fixed.
9. **Files the engine writes by itself** (configuration, caches that are tracked) are checked and left out unless intended.

## The frame time against before

A threshold is measured, never guessed:

- At least two runs before the change and two after (three each when a run is short), on the same device, with nothing else working on it, the same route (the
  autopilot), the same frame cap.
- The median frame time is the fine measure; the longest frame changes a lot between equal runs and only catches a new
  stutter. The 99th percentile sits between them.
- A place that got worse by more than the two runs before differ from each other is a regression: do not merge; find the
  cause or withdraw the change. If the longest frame alone looks worse, run two more before looking for a cause.
- A place measured on one side only (a new room) is not judged by the tool: its numbers are read and reported.
- The table goes in the report. On the web, the frame time is measured on the kind of GPU the players have; a phone game is
  measured on a phone.

## Before giving something to the director

First, **the comparison with the decisions**, made by someone who did not build it: the thing's section of `DECISIONS.md`,
the approved drawing, and the director's own words about it. What does not match is fixed first, or told in one line with
the thing. The pictures are looked at after this comparison, not instead of it.

To look at:

- Pages and pictures through one index, all together, not one per message.
- Beside a still image, the frame taken from the game at that point.
- A picture is looked at before it is sent, enlarged where the director must judge (the joint, the edge, not the whole
  figure); dark or unreadable pictures are fixed first.
- The defects that remain, in three lines.

To play: skill `playtest`, with the honest card.

## After

Work copies and merged branches removed (after looking at what they hold that costs to redo), no process left running,
locks free; `PLAN.md` rewritten with what is verified, what is not and what remains open; in `DECISIONS.md` the state of
the entries the work changed.
