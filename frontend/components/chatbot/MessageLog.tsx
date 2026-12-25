import { useEffect, useRef } from "react"
import type { ChatStatus, UIMessage } from "ai"
import { cn } from "@/lib/utils"
import { COMMANDS } from "./config"
import { ParsedMessage } from "./ParsedMessage"
import { TypingDots } from "./hud"
import { getMessageText } from "./utils"
import type { ConsoleNote } from "./types"

interface MessageLogProps {
  messages: UIMessage[]
  stamps: Record<string, string>
  status: ChatStatus
  note: ConsoleNote | null
  onCommand: (prompt: string) => void
  onNavigate: () => void
  onRetry: () => void
}

const sysLabel = "font-mono text-[9px] uppercase tracking-[0.18em] text-[#6a9aa6]"

export function MessageLog({ messages, stamps, status, note, onCommand, onNavigate, onRetry }: MessageLogProps) {
  const bottomRef = useRef<HTMLDivElement>(null)
  const isLoading = status === "streaming" || status === "submitted"
  const showQuickCommands = messages.length === 1 && !isLoading

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, note, status])

  return (
    <div
      role="log"
      aria-live="polite"
      aria-relevant="additions text"
      className="relative z-10 flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-3.5 scroll-smooth min-h-0"
      style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(0,229,255,0.25) transparent" }}
    >
      {messages.map((msg, i) => {
        const isBot = msg.role === "assistant"
        const text = getMessageText(msg)
        const streaming = isLoading && i === messages.length - 1 && isBot

        return (
          <div key={msg.id} className={cn("flex flex-col gap-1", !isBot && "items-end")}>
            <div className={cn("flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em]", !isBot && "flex-row-reverse")}>
              <span className={isBot ? "text-[#00e5ff]" : "text-[#00ff9c]"}>{isBot ? "[smith]" : "[you]"}</span>
              {stamps[msg.id] && <span className="text-[#6a9aa6]">{stamps[msg.id]}</span>}
            </div>

            <div
              className={cn(
                "font-mono text-[12px] leading-[1.65] px-3 py-2 max-w-[92%]",
                isBot
                  ? "border-l-2 border-[#00e5ff]/60 bg-[#00e5ff]/[0.04] text-[#d7f9ff] rounded-r-md self-start"
                  : "border-r-2 border-[#00ff9c]/60 bg-[#00ff9c]/[0.04] text-white rounded-l-md self-end text-right",
              )}
            >
              {!isBot ? (
                <span className="whitespace-pre-wrap break-words">{text}</span>
              ) : streaming && text === "" ? (
                <TypingDots />
              ) : (
                <>
                  <ParsedMessage content={text} onNavigate={onNavigate} />
                  {streaming && (
                    <span className="inline-block w-[2px] h-[13px] bg-[#7df9ff] animate-[blink_1s_step-end_infinite] ml-0.5 align-middle rounded-full" />
                  )}
                </>
              )}
            </div>
          </div>
        )
      })}

      {showQuickCommands && (
        <div className="flex flex-col gap-1.5 pt-1">
          <div className={sysLabel}>[sys] quick commands</div>
          <div className="flex flex-wrap gap-1.5">
            {COMMANDS.filter((c) => c.prompt).map((c) => (
              <button
                key={c.cmd}
                onClick={() => onCommand(c.prompt!)}
                title={c.hint}
                className="font-mono text-[10px] px-2.5 py-1 rounded-sm cursor-pointer transition-all duration-200 border border-[#00e5ff]/30 bg-[#00e5ff]/[0.04] text-[#9ff6ff] hover:text-[#04070d] hover:bg-[#00e5ff] hover:border-[#00e5ff] active:scale-95"
              >
                {c.cmd}
              </button>
            ))}
          </div>
        </div>
      )}

      {note?.kind === "text" && <div className="font-mono text-[11px] text-[#ffb86c]">[sys] {note.text}</div>}

      {note?.kind === "help" && (
        <div className="font-mono text-[11px] text-[#bfefff] border border-[#00e5ff]/20 bg-[#00e5ff]/[0.03] rounded-sm px-3 py-2">
          <div className={cn(sysLabel, "mb-1.5")}>[sys] commands</div>
          {COMMANDS.map((c) => (
            <div key={c.cmd} className="flex gap-3">
              <span className="text-[#00e5ff] w-[96px] flex-shrink-0">{c.cmd}</span>
              <span className="text-[#8fb3bd]">{c.hint}</span>
            </div>
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="flex items-center gap-3 font-mono text-[11px] text-[#ff6b6b]">
          <span>[sys] link fault - the response failed.</span>
          <button
            onClick={onRetry}
            className="px-2 py-0.5 rounded-sm border border-[#ff6b6b]/40 hover:bg-[#ff6b6b]/15 uppercase tracking-wider text-[10px]"
          >
            retry
          </button>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  )
}
