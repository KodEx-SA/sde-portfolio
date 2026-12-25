import type { UIMessage } from "ai"

// Keep in sync with the model used in backend/src/routes/chat.ts
export const MODEL_LABEL = "groq · gpt-oss-120b"

const WELCOME_TEXT =
  "Smith online - portfolio assistant.\n\n> Knowledge base loaded: Ashley's work, stack and availability.\n> Ready. Ask me anything, or run a command below."

export const createWelcomeMessage = (): UIMessage => ({
  id: "welcome",
  role: "assistant",
  parts: [{ type: "text", text: WELCOME_TEXT }],
})

export type Command = {
  cmd: string
  hint: string
  /** When set, the command sends this exact question to Smith. Otherwise it is handled locally. */
  prompt?: string
}

export const COMMANDS: readonly Command[] = [
  { cmd: "/projects", hint: "what Ashley has built", prompt: "What has Ashley built?" },
  { cmd: "/stack", hint: "the tech stack", prompt: "Show me the stack" },
  { cmd: "/ai", hint: "AI projects", prompt: "Any AI projects?" },
  { cmd: "/github", hint: "jump to GitHub", prompt: "Take me to GitHub" },
  { cmd: "/availability", hint: "is Ashley available?", prompt: "Is Ashley available?" },
  { cmd: "/help", hint: "list commands" },
  { cmd: "/clear", hint: "start a new session" },
]

export const API_URL = `${process.env.NEXT_PUBLIC_API_URL ?? ""}/api/chat`
