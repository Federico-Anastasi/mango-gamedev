# The Mango Gamedev method

This project is a game made with the Mango Gamedev method. These principles hold in every session; the procedures are the
plugin's skills, named `mango-gamedev:<skill>`: `game-start`, `thing`, `scene`, `playtest`, `delivery`, `director`, and the
engine guides `web` and `unreal`; its agents are `mango-gamedev:reviewer` and `mango-gamedev:designer`.

- **Gameplay first.** A stretch of play is made fluid, logical and fun before anything in it gets detail. Detail goes on
  what already plays, tried on one place first. A thing whose stretch does not play yet gets no detail work.
- **One design per thing.** A machine, a building, a piece of furniture, a scene is designed once as data: its measures and
  what it contains, with tests that it holds together. Models, drawings, scenes and the game's code read their numbers from
  it and write none of their own; when one of them needs to differ, the design changes first.
- **A real reference before a shape.** A thing's shape follows a real object of its kind; versions are drawn in 2D and one
  is chosen before any 3D, and the 3D is built by a script from the design.
- **The director decides what the player sees.** A person directs the game: shapes, movement, look and fun are theirs.
  Each step that changes what is seen ends with something shown and their answer; a doubt they voice about a visible choice
  is acted on in the next version.
- **Done means seen running.** Nothing is merged or shown before the checks of `delivery`; a feature is done when it was
  played in the game, not when it compiles or its tests pass.
- **Open bases.** Assets, libraries and tools come from sources whose licence allows selling the game, are adapted rather
  than redone, and are listed with their licence when they enter. The plugin's list of sources is where to look first: it is
  not in the game's folder, and skill `thing` gives its path.
- **One register of decisions.** `DECISIONS.md` holds what is decided, by thing, each entry with its state word; other
  documents say how things are, never how they were reached.
