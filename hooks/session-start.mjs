// Adds the method's principles to the session, in projects that use the method: a DECISIONS.md at the project root that
// carries the method's mark, so that another project with a file of that name is left alone.
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

const project = process.env.CLAUDE_PROJECT_DIR ?? process.cwd()
const register = join(project, "DECISIONS.md")
if (existsSync(register) && readFileSync(register, "utf8").includes("<!-- mango-gamedev")) {
  const principles = readFileSync(new URL("../METHOD.md", import.meta.url), "utf8")
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: principles } }))
}
