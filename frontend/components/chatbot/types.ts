export type AgentState = "STANDBY" | "PROCESSING" | "RESPONDING" | "FAULT"

/** Local, console-only message. Never sent to the model. */
export type ConsoleNote = { kind: "help" } | { kind: "text"; text: string }
