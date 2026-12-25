import { COMMANDS, type Command } from "./config"

export type CommandResolution =
  | { kind: "command"; command: Command }
  | { kind: "ambiguous"; input: string; options: Command[] }
  | { kind: "unknown"; input: string }

/** Resolves typed slash-command text. An exact match wins; otherwise a unique prefix match is accepted. */
export function resolveCommand(raw: string): CommandResolution {
  const input = raw.trim().split(/\s+/)[0].toLowerCase()
  const exact = COMMANDS.find((c) => c.cmd === input)
  if (exact) return { kind: "command", command: exact }

  const partial = COMMANDS.filter((c) => c.cmd.startsWith(input))
  if (partial.length === 1) return { kind: "command", command: partial[0] }
  if (partial.length > 1) return { kind: "ambiguous", input, options: partial }
  return { kind: "unknown", input }
}

/** Autocomplete candidates while the user is still typing a command (no spaces yet). */
export function suggestCommands(value: string): Command[] {
  if (!value.startsWith("/") || value.includes(" ")) return []
  const typed = value.toLowerCase()
  return COMMANDS.filter((c) => c.cmd.startsWith(typed) && c.cmd !== typed)
}
