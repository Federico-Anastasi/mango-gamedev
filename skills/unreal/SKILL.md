---
name: unreal
description: The engine guide for a game in Unreal Engine 5 with the Mango Gamedev method - levels written by scripts from the designs, one library of models, the engine driven without a window for pictures, plays and frame times, Python in the editor, locks on the graphics card and the build, MetaHuman characters and their outfits, and the traps that cost hours. Use when setting up, building, scripting, measuring or debugging an Unreal Engine game ("Unreal", "the Unreal editor", "MetaHuman", "Nanite", "the Unreal build fails"). Commands to drive the live editor come from Epic's own plugin for Claude Code; this guide is the method around them. Not for a game in the browser (skill web).
---

# unreal

How a game in Unreal Engine 5 is made with this method: everything the director sees is written by scripts from the
designs, so it can be rebuilt, and the engine is driven from the command line, so agents can take pictures and play.

For acting on a live editor (actors, blueprints, materials, sequencer), install Epic's plugin for Claude Code
(`unreal-engine-skills-for-claude-code` in the official marketplace), which exposes the editor's tools over MCP; the
editor needs its Model Context Protocol and AllToolsets plugins enabled and the server started (its README says how).
Written against Unreal Engine 5.8.

MetaHuman, Epic's animation sets, Fab and the rest, with links and licences:
`${CLAUDE_PLUGIN_ROOT}/docs/resources.md`.

## The project

- Code in C++, the game's own module; the rules of the game in a module with no engine dependency, with its own tests, so they
  build and test fast and can be compiled for the web too (skill `web`, Emscripten).
- **Levels are written by scripts** from the scenes' data and the things' designs; a level edited by hand is a second design
  that drifts. A scene's places are points with tags the code finds; the way the tools walk is points in order.
- **One library of models**: each model imported once for every level, and again only when it changed; a level gives its
  materials to the actor, not to the mesh. A mesh's properties are set in one go: each change rebuilds it (in one
  project, a model with 19 property changes took three minutes).
- **One command brings models and levels up to date** and knows their order and what changed; it can print what it would
  redo and why. A round from a changed model to a picture is measured and not lengthened.
- Every command is written once, in one list of the project; each tool says how long it takes.

## Driving the engine without a window

- The game without a window: `-game -RenderOffscreen` with a fixed frame rate and a duration (`-benchmark -fps=<n>
  -benchmarkseconds=<s>`), `-dumpmovie` for pictures (it continues the numbering: old pictures are removed first). `-stdout`
  shows only from `Display` up; the rest is in the project's log.
- Keys held from the first frame: `-ExecCmds="Input.+key W"`. A switch the code reads in `BeginPlay` goes on the command line
  (`FParse::Param`): a command given with `-ExecCmds` arrives after the character is born.
- A script that drives the player at precise moments uses `unreal.register_slate_post_tick_callback` (it works in `-game`)
  and schedules by the game time it adds up from each tick, never by frames: without a window frames run many times faster.
- In `-game` there are no editor subsystems: the world for a console command from Python is `unreal.find_object(None,
  "/Game/<Path>.<Name>")`; a key given with the world `None` crashes the engine. Python cannot spawn actors there.
- A close view in the game: time almost stopped (`slomo 0.0001`), the follow camera taken off its arm and put back after;
  under `pause` the camera does not move to a new target.
- `/Game/...` paths are passed from PowerShell or with `MSYS_NO_PATHCONV=1`: Git Bash turns them into disk paths.
- Pictures in another language need the game's own language switch; `-language=` alone is not enough.

## Python in the editor

- An engine Python name never used before is tried first in a script of seconds (`UnrealEditor-Cmd -run=pythonscript` on a
  fresh actor), not at the end of a ten-minute write: a wrong name on the last line throws the run away.
- An editor opened with `-ExecutePythonScript` closes at the end of the script unless the script keeps it alive
  (`unreal.EditorPythonScripting.set_keep_python_script_alive(True)`).
- In the Python commandlet `StaticMeshEditorSubsystem` does not exist: Nanite is set through the mesh's `nanite_settings`.
- Exporting a skeletal mesh from a commandlet with `-nullrhi` crashes: it needs `-AllowCommandletRendering -RenderOffscreen`.
- A mesh imported again keeps the texture that already exists at its path: the texture is imported by itself with replace.
- A file restored by copying an old one over it keeps the old date and the build does not recompile it: touch it.
- After starting the engine, check the configuration files: it writes there by itself.

## The machine

- **Locks**: a tool that uses the graphics card takes a card lock (a file held open with the holder's process id), and builds
  take a build lock, so several sessions and agents can share one machine. In one folder the engine runs one instance at a
  time, and nothing is built there while it runs: a build with the engine on does not link and leaves tests on old code
  without saying so. No `git stash`, `merge` or `checkout` while the engine runs in that folder.
- **The card**: with several cards the editor can pick one whose driver it refuses; pass
  `-ini:Engine:[SystemSettings]:r.GraphicsAdapter=<n>` and check the `Found D3D12 adapter` lines in the log after any change
  of cards.
- **The editor for the director** is launched detached from the session (or a session timeout closes it while they look),
  stopped by its process id when they are done, opened on the scene and on their audio device. An editor stopped by force
  can stay half-closed; its process is ended through `Win32_Process` `Terminate`.
- **Work copies**: a worktree per agent, with the project's content copied in (never linked); in one project, about 1 GB before
  building and 5 GB after. Count the disk before launching several.

## Seeing what the director will see

- A level opened for the director is looked at in the editor first, not only in the game's pictures: the editor shows what
  the game hides, and a fully transparent glass looks like a hole. What only stops the player has no visible mesh.
- The editor's own window is pictured by a script (`PrintWindow` on its window, not the screen).
- Nanite does not draw transparent materials: glass is a mesh of its own. Materials are told apart by slot.
- Few lights, each with a purpose; only a light whose shadow is seen casts one. When materials go from light to dark, the
  lights are redone.
- A small room is shown in first person; a camera behind hides whoever stands in front.

## Frame time

Two runs before and two after on the same card with nothing else on the machine, the same route and the same frame cap
(uncapped and without a window the engine stalls for 100-300 ms every half second, and runs with and without it do not
compare). Median and 99th percentile per place; the threshold is the spread of the runs before (skill `delivery`).

## Characters

What holds for any engine is in `${CLAUDE_PLUGIN_ROOT}/skills/thing/references/characters.md`. In Unreal:

- Bodies and faces are MetaHumans. MetaHuman Creator needs its optional content installed with the engine; in the editor
  opened with a window it can be scripted through the MetaHuman toolset, and its window pictured on its own. Without a window
  the body does not change, and the geometry export needs the whole editor (in the commandlet it stops the engine).
- Animation from Epic's animation sets retargeted to the character; the code fits them to the props, never builds a pose
  by turning bones.
- Outfits are MetaHuman resizable outfits (Chaos Outfit Asset): a cloth asset from the draped mesh with skin weights of your
  own, resized by Epic's graph to other bodies. Rebuilding an outfit that already exists crashes the editor: delete and
  make anew. A free outfit package (`.mhpkg`) is imported with the engine's import task and fitted with Epic's resize graph;
  its hidden-face map is checked.
- A material on a skeletal mesh or an outfit needs its parent marked for that use (skeletal mesh, clothing), or the game
  draws the default grey grid while the editor's preview looks right.
- A bone the mesh lacks is not evaluated, and `GetSocketTransform` on it returns the component's transform without an error:
  read it from the clip and put it on a bone the mesh has.
