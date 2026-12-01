import { createRequire } from "node:module"
import { describe, expect, it } from "vitest"

const require = createRequire(import.meta.url)
const { fixSource } = require("../../scripts/fix-zod-defaults.js") as {
  fixSource: (source: string) => { output: string; fixed: number }
}

describe("fix-zod-defaults", () => {
  it("narrows string values inside object defaults and leaves the rest alone", () => {
    const source = [
      'export const fooModeDefault = "word"',
      "export const fooNamesDefault = {",
      "  matches: [],",
      '  match_mode: "word"',
      "}",
      "export const fooTimeoutDefault = {",
      "  timeout: 30,",
      '  mode: "auto",',
      "  enabled: false",
      "}",
      ""
    ].join("\n")

    const { output, fixed } = fixSource(source)

    expect(fixed).toBe(2)
    expect(output).toContain('  match_mode: "word" as const\n')
    expect(output).toContain('  mode: "auto" as const,\n')
    expect(output).toContain('export const fooModeDefault = "word"\n')
    expect(output).toContain("  matches: [],\n")
    expect(fixSource(output).fixed).toBe(0)
  })
})
