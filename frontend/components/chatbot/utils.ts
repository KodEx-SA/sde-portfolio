import type { ChatStatus } from "ai"
import type { AgentState } from "./types"

/** Plain text of a UI message (v5+ messages store text in `parts`). */
export function getMessageText(msg: { parts?: Array<{ type: string; text?: string }>; content?: string }): string {
  if (msg.parts) {
    return msg.parts
      .filter((p) => p.type === "text")
      .map((p) => p.text ?? "")
      .join("")
  }
  return msg.content ?? ""
}

export const formatTime = (date = new Date()) =>
  date.toLocaleTimeString("en-ZA", { hour12: false })

export function toAgentState(status: ChatStatus): AgentState {
  switch (status) {
    case "error": return "FAULT"
    case "submitted": return "PROCESSING"
    case "streaming": return "RESPONDING"
    default: return "STANDBY"
  }
}

export const createSessionId = () => Math.random().toString(16).slice(2, 6).toUpperCase()
