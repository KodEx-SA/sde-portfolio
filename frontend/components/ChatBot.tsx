"use client"

import { useEffect, useRef, useState } from "react"
import { useChat, Chat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { cn } from "@/lib/utils"
import { API_URL, createWelcomeMessage } from "./chatbot/config"
import { resolveCommand } from "./chatbot/commands"
import { useMessageStamps, useResponseLatency, useUnreadReplies } from "./chatbot/hooks"
import { createSessionId, toAgentState } from "./chatbot/utils"
import type { ConsoleNote } from "./chatbot/types"
import { Launcher } from "./chatbot/Launcher"
import { ConsoleHeader } from "./chatbot/ConsoleHeader"
import { MessageLog } from "./chatbot/MessageLog"
import { ConsoleInput } from "./chatbot/ConsoleInput"

// Smith: the portfolio's agent console. Talks to POST {NEXT_PUBLIC_API_URL}/api/chat (see backend/src/routes/chat.ts).
// UI pieces live in ./chatbot; this file only owns state and wires them together.

const windowClassName = (maximised: boolean, minimised: boolean) =>
  cn(
    "fixed z-40 flex flex-col transition-all duration-300 overflow-hidden",
    "bottom-0 left-0 right-0 rounded-t-xl sm:bottom-24 sm:right-5 sm:left-auto sm:rounded-md", // mobile sheet / desktop panel
    maximised
      ? "sm:bottom-4 sm:right-4 sm:left-4 sm:top-4 sm:w-auto sm:h-auto w-full h-[96dvh]"
      : "w-full sm:w-[460px] h-[80dvh] sm:h-[600px]",
    minimised && !maximised && "sm:!h-[44px] h-[44px] bottom-24 rounded-md left-auto right-5 w-[300px]",
    "bg-[#05090f] border border-[#00e5ff]/30",
    "shadow-[0_-4px_40px_rgba(0,0,0,0.7),0_0_0_1px_rgba(0,229,255,0.08),0_0_30px_rgba(0,229,255,0.06)]",
    "sm:shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_0_1px_rgba(0,229,255,0.08),0_0_40px_rgba(0,229,255,0.08)]",
  )

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [minimised, setMinimised] = useState(false)
  const [maximised, setMaximised] = useState(false)
  const [inputValue, setInputValue] = useState("")
  const [note, setNote] = useState<ConsoleNote | null>(null)
  const [session] = useState(createSessionId)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const [chat] = useState(
    () => new Chat({
      transport: new DefaultChatTransport({ api: API_URL }),
      messages: [createWelcomeMessage()],
    }),
  )
  const { messages, sendMessage, stop, setMessages, regenerate, status } = useChat({ chat })

  const isLoading = status === "streaming" || status === "submitted"
  const agentState = toAgentState(status)
  const unread = useUnreadReplies(status, open)
  const { stamps, reset: resetStamps } = useMessageStamps(messages)
  const { latency, reset: resetLatency } = useResponseLatency(status)

  // Focus the input when the console opens; close on Escape
  useEffect(() => {
    if (!open) return
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 150)
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      clearTimeout(focusTimer)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  function resetSession() {
    stop()
    setMessages([createWelcomeMessage()])
    setInputValue("")
    setNote(null)
    resetStamps()
    resetLatency()
  }

  function ask(text: string) {
    if (isLoading) return
    setNote(null)
    sendMessage({ text })
  }

  function runCommand(raw: string) {
    const result = resolveCommand(raw)

    if (result.kind === "unknown") {
      return setNote({ kind: "text", text: `unknown command: ${result.input} - type /help` })
    }
    if (result.kind === "ambiguous") {
      const options = result.options.map((c) => c.cmd).join(", ")
      return setNote({ kind: "text", text: `ambiguous: ${result.input} - did you mean ${options}?` })
    }

    const { command } = result
    if (command.cmd === "/clear") return resetSession()
    if (command.cmd === "/help") return setNote({ kind: "help" })
    if (command.prompt) ask(command.prompt)
  }

  function handleSubmit() {
    const text = inputValue.trim()
    if (!text || isLoading) return
    setInputValue("")
    if (text.startsWith("/")) runCommand(text)
    else ask(text)
  }

  return (
    <>
      <Launcher open={open} unread={unread} onToggle={() => setOpen((o) => !o)} />

      {open && (
        <div aria-hidden className="fixed inset-0 z-30 bg-black/70 backdrop-blur-sm sm:hidden" onClick={() => setOpen(false)} />
      )}

      {open && (
        <div className={windowClassName(maximised, minimised)} role="dialog" aria-label="Smith agent console">
          {/* HUD corner brackets */}
          <span aria-hidden className="pointer-events-none absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-[#00e5ff]/70 z-20" />
          <span aria-hidden className="pointer-events-none absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-[#00e5ff]/70 z-20" />
          <span aria-hidden className="pointer-events-none absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-[#00e5ff]/70 z-20" />
          <span aria-hidden className="pointer-events-none absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-[#00e5ff]/70 z-20" />

          {isLoading && (
            <div aria-hidden className="hud-sweep pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-[#00e5ff] shadow-[0_0_12px_#00e5ff]" />
          )}

          <ConsoleHeader
            session={session}
            agentState={agentState}
            minimised={minimised}
            maximised={maximised}
            onReset={resetSession}
            onToggleMinimise={() => setMinimised((m) => !m)}
            onToggleMaximise={() => { setMaximised((m) => !m); setMinimised(false) }}
            onClose={() => setOpen(false)}
          />

          {!minimised && (
            <>
              <MessageLog
                messages={messages}
                stamps={stamps}
                status={status}
                note={note}
                onCommand={ask}
                onNavigate={() => setOpen(false)}
                onRetry={() => regenerate()}
              />
              <ConsoleInput
                value={inputValue}
                onChange={setInputValue}
                onSubmit={handleSubmit}
                onStop={stop}
                isLoading={isLoading}
                agentState={agentState}
                latencyMs={latency}
                messageCount={Math.max(messages.length - 1, 0)}
                inputRef={inputRef}
              />
            </>
          )}
        </div>
      )}
    </>
  )
}
