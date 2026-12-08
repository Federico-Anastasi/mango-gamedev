---
name: playtest
description: Have a game played - by agents, through the state the game exposes and a clock a script can advance, and by the director, with a whole stretch prepared, one line on what the trial must decide, and the play read from the log before asking. Use in a game project when the director wants to play or try something ("let me play it", "is it fun"), when an agent must play the game to check a change, and when the director says the game feels wrong ("it feels off", "too floaty", "unnatural"). Not for the checks before a merge (skill delivery).
---

# playtest

Whether the game is fun is the director's judgement; whether it works is ours, and an agent can play it to find out. Both
need a game that can be played from outside, the same way every time.

## What the game exposes

From the first playable stretch (skill `game-start`):

- **Its state as text**: a function that returns where the player is, what they hold, the score, the time, the phase, as
  JSON. On the web, `window.render_game_to_text()`; in an engine, a console command or a log line.
- **A clock a script can advance**: `advanceTime(ms)` runs at once the whole fixed steps those milliseconds hold, and from
  then on the game moves only when a script advances it, so a test brings the game to a known moment and reads it there.
  Milliseconds that do not fill a step are kept for the next call. The rules step at a fixed rate from a seed, so the same inputs give the same game.
- **A ready signal**: set once, after the first frame in which the game is really drawn, so that measures start at the
  same point.
- **Switches in the address or on the command line** for what tests need: a seed, a starting point, an autopilot that plays
  a fixed route, a picture's view.

## Agents playing

- An agent plays with real inputs (keys, touches, a pad) or the autopilot, reads the state, and takes pictures; it opens
  every picture it relies on. A test that only reads numbers cannot see a thing floating or a screen left black.
- Visual feedback is part of the loop: a change is checked in a picture of the game, not in the code.
- A tool that plays in the player's place follows the way the scene marks, not a straight line to the goal.
- In a run without a window, frames run faster than the game's pace: a script that drives the player schedules by the game
  time it adds up, never by a count of frames.

## The director playing

- What the director plays is a whole stretch, equal to what they approved, never a piece half done. It is played by us first
  in the same program and on the same kind of device they will use, and shown in a picture before it is opened for them.
- One line on what the trial must decide. If it decides nothing of theirs, it is not asked.
- The known defects are told before.
- It is opened ready: the game on their screen or a link for their phone, the sound on the device they listen from, nothing
  else to set up. They are asked one step at a time, and only for what nobody else can do.
- After the play, read what they did (the game's log of the session) before asking them anything.
- A change is tried again only to check a correction, never as a blank round.

## When something feels wrong

When the director says a thing is unnatural, floaty or ridiculous, compare it with reality in numbers before touching it: a
walk's step length and bounce against a person at the same speed, a fall against gravity, a door's swing against a real
door's time. Tell them the cause in one line, then change the cause. A retouch that leaves the cause in place is, for them,
"nothing changed".

When they name a defect in one word ("bug", "the boxes"), go and look where they are looking before answering.

## The honest card

Every hand-over that includes something to play says, in one line, whether a person has played it yet: "Played by the
director", "Played by us in the game", or "Not yet played by a person". Tests passing is not playing.
