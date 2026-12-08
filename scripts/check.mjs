// Checks the plugin's own text: every path it writes in backticks exists, every skill it names exists, and each skill stays within
// the sizes Claude Code reads well. node scripts/check.mjs (exit 1 on a problem).
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs"
import { join, dirname, relative, sep } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (["node_modules", "target", "dist", ".git"].includes(name)) return []
    return statSync(path).isDirectory() ? walk(path) : [path]
  })

const texts = walk(root).filter((p) => p.endsWith(".md"))
const skills = new Set(readdirSync(join(root, "skills")))
const problems = []

// Paths inside the plugin, written in backticks. In a skill they are read from the user's project, so they must go through
// the variables Claude Code fills in: ${CLAUDE_PLUGIN_ROOT} (the plugin) or ${CLAUDE_SKILL_DIR} (the skill's folder).
const own = /^(templates|skills|agents|hooks|scripts|references)\//
const agents = new Set(readdirSync(join(root, "agents")).map((n) => n.replace(/\.md$/, "")))
for (const file of texts) {
  const text = readFileSync(file, "utf8")
  const inSkill = relative(root, file).startsWith("skills") || relative(root, file).startsWith("agents") || relative(root, file).startsWith("hooks")
  const skillDir = join(root, ...relative(root, file).split(sep).slice(0, 2))
  for (const [, raw] of text.matchAll(/`([^`\s<>]+)`/g)) {
    const path = raw.replace("${CLAUDE_PLUGIN_ROOT}/", "@root/").replace("${CLAUDE_SKILL_DIR}/", "@skill/")
    if (path.startsWith("@root/") || path.startsWith("@skill/")) {
      const target = path.startsWith("@root/") ? join(root, path.slice(6)) : join(skillDir, path.slice(7))
      if (!existsSync(target)) problems.push(`${relative(root, file)}: points to ${raw}, which does not exist`)
      continue
    }
    if (!own.test(path)) continue
    if (inSkill) problems.push(`${relative(root, file)}: ${raw} is read from the user's project; write it with \${CLAUDE_PLUGIN_ROOT} or \${CLAUDE_SKILL_DIR}`)
    else if (!existsSync(join(root, path)) && !existsSync(join(dirname(file), path))) problems.push(`${relative(root, file)}: points to ${path}, which does not exist`)
  }
  for (const [, list] of text.matchAll(/skills? ((?:`[a-z-]+`(?:, | and | or )?)+)/g)) {
    for (const [, name] of list.matchAll(/`([a-z-]+)`/g)) {
      if (!skills.has(name)) problems.push(`${relative(root, file)}: names skill ${name}, which does not exist`)
    }
  }
  for (const [, name] of text.matchAll(/mango-gamedev:([a-z-]+)/g)) {
    if (!skills.has(name) && !agents.has(name) && name !== "") problems.push(`${relative(root, file)}: names mango-gamedev:${name}, which does not exist`)
  }
}

for (const name of skills) {
  const file = join(root, "skills", name, "SKILL.md")
  if (!existsSync(file)) {
    problems.push(`skills/${name}: no SKILL.md`)
    continue
  }
  const text = readFileSync(file, "utf8")
  const lines = text.split("\n").length
  if (lines > 500) problems.push(`skills/${name}/SKILL.md: ${lines} lines, over 500`)
  const front = text.match(/^---\n([\s\S]*?)\n---/)
  if (!front) {
    problems.push(`skills/${name}/SKILL.md: no frontmatter`)
    continue
  }
  const declared = front[1].match(/^name: (.+)$/m)?.[1]
  if (declared !== name) problems.push(`skills/${name}/SKILL.md: name is ${declared}, the folder is ${name}`)
  const description = front[1].match(/^description: (.+)$/m)?.[1] ?? ""
  if (description.length > 1024) problems.push(`skills/${name}/SKILL.md: description of ${description.length} characters, over 1024`)
}

if (problems.length) {
  console.log(problems.join("\n"))
  process.exit(1)
}
console.log(`ok: ${texts.length} files, ${skills.size} skills`)
