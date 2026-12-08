# Agents working in parallel

A game has many independent pieces (things, pages, sounds), so agents can build several at once. These are the rules that
keep their work mergeable and the machine usable.

- **One copy per agent**: a git worktree of its own, its own build folder, its own ports. Large asset folders that are not
  in git are copied into the copy, never linked: a link lets one agent's clean-up empty another's folder.
- **One deliverable per agent**, or two small ones, with the order of delivery and where to stop with a state seen and
  committed. An agent commits at each step in its copy: what is not committed is lost if the machine stops.
- **No two agents on the same thing.** A design is extended, not redone in another file. Agents that draw at the same time
  split the names first (a folder and a file prefix each), or their files collide at the merge.
- **The brief is the whole context**: the goal, what is decided (the entries of `DECISIONS.md` pasted in, and the path of
  the main copy's register, since the copy's may be old), the files it may touch, what it must not run, how "done" is
  checked, what to hand back. A decision taken while copies are open goes to the agents it touches at once.
- **Clean before the brief**: what is superseded (old pages, old data) is removed first; an agent that reads the old draws
  it again.
- **Shared devices behind a lock**: the graphics card, the engine in one folder, the build. A tool that uses one takes its
  lock (a file held open with the holder's process id) and waits; a build never runs while the engine runs in the same
  folder.
- **Visual design by the strongest model**: drawing shapes the director judges by eye is where quality matters most.
- **Analysis comes back in the agent's final answer**, not as a report file.
- **After the merge**: the copy is removed once its unrecoverable outputs (a long simulation, a drape) are moved to whoever
  uses them; no process of the agent is left running.
