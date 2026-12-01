/**
 * Post-generation fix for the orval Zod output.
 *
 * For an object-valued default, orval emits a plain constant:
 *
 *   export const fooParticipantNamesDefault = { matches: [], match_mode: "word" }
 *
 * and later passes it to `.default(...)` on a schema whose `match_mode` is
 * `zod.enum(["word"])`. TypeScript widens the property to `string`, which is not
 * assignable to the enum, so the declaration build fails (TS2769).
 *
 * This script appends `as const` to string values inside those object-literal
 * default constants, which keeps their literal type. Arrays and numbers are left
 * alone: `as const` on the whole object would make arrays readonly and break
 * `.default()` in the other direction.
 */
const fs = require("node:fs")
const path = require("node:path")

const GENERATED_DIR = path.join(__dirname, "..", "src", "generated")

// `export const <name>Default = {` ... `}` at the start of a line, non-greedy to the closing brace.
const OBJECT_DEFAULT = /^export const \w+Default = \{\n[\s\S]*?^\}/gm
// A property whose value is a double-quoted string, not already narrowed.
const STRING_PROPERTY = /^(\s+[\w$]+: "(?:[^"\\]|\\.)*")(?! as const)(,?)$/gm

function listZodFiles(dir) {
  const files = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...listZodFiles(fullPath))
    } else if (entry.name.endsWith(".zod.ts")) {
      files.push(fullPath)
    }
  }
  return files
}

function fixSource(source) {
  let fixed = 0
  const output = source.replace(OBJECT_DEFAULT, (block) =>
    block.replace(STRING_PROPERTY, (_match, property, comma) => {
      fixed++
      return `${property} as const${comma}`
    })
  )
  return { output, fixed }
}

function main() {
  if (!fs.existsSync(GENERATED_DIR)) {
    console.error(`fix-zod-defaults: ${GENERATED_DIR} does not exist, run the generator first`)
    process.exit(1)
  }

  let total = 0
  for (const file of listZodFiles(GENERATED_DIR)) {
    const source = fs.readFileSync(file, "utf8")
    const { output, fixed } = fixSource(source)
    if (fixed > 0) {
      fs.writeFileSync(file, output)
      total += fixed
      console.log(`fix-zod-defaults: ${path.relative(process.cwd(), file)} (${fixed})`)
    }
  }
  console.log(`fix-zod-defaults: narrowed ${total} string default(s)`)
}

if (require.main === module) {
  main()
}

module.exports = { fixSource }
