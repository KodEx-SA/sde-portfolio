import { useEffect, type RefObject } from "react"
import { Send } from "lucide-react"
import { cn } from "@/lib/utils"
import { AGENT_STATE_STYLE } from "./hud"
import { suggestCommands } from "./commands"
import type { AgentState } from "./types"

interface ConsoleInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  onStop: () => void
  isLoading: boolean
  agentState: AgentState
  latencyMs: number | null
  messageCount: number
  inputRef: RefObject<HTMLTextAreaElement | null>
}

export function ConsoleInput({
  value, onChange, onSubmit, onStop, isLoading, agentState, latencyMs, messageCount, inputRef,
}: ConsoleInputProps) {
  const state = AGENT_STATE_STYLE[agentState]
  const matches = suggestCommands(value)

  // Auto-grow the textarea up to a max height
  useEffect(() => {
    const el = inputRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 100)}px`
  }, [value, inputRef])

  return (
    <div className="relative z-10 border-t border-[#00e5ff]/20 bg-[#08111a]/95 px-3 pb-3 pt-2 flex-shrink-0">
      {matches.length > 0 && (
        <div className="mb-2 flex flex-col border border-[#00e5ff]/25 rounded-sm bg-[#05090f] overflow-hidden">
          {matches.map((c) => (
            <button
              key={c.cmd}
              type="button"
              onClick={() => { onChange(c.cmd); inputRef.current?.focus() }}
              className="flex gap-3 px-2.5 py-1 font-mono text-[11px] text-left hover:bg-[#00e5ff]/10"
            >
              <span className="text-[#00e5ff] w-[96px] flex-shrink-0">{c.cmd}</span>
              <span className="text-[#8fb3bd]">{c.hint}</span>
            </button>
          ))}
        </div>
      )}

      <form onSubmit={(e) => { e.preventDefault(); onSubmit() }} className="flex items-end gap-2">
        <span className="font-mono text-[#00b8d4] text-[13px] pb-[9px] flex-shrink-0 select-none leading-none" aria-hidden>
          ❯
        </span>

        <textarea
          ref={inputRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Tab" && matches.length > 0) {
              e.preventDefault()
              onChange(matches[0].cmd)
            } else if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              onSubmit()
            }
          }}
          aria-label="Message Smith"
          placeholder="ask something, or type /"
          rows={1}
          disabled={isLoading}
          className="flex-1 resize-none bg-transparent font-mono text-[12px] text-[#e6fbff] leading-relaxed placeholder:text-[#4f7c88] caret-[#7df9ff] focus:outline-none border-0 ring-0 disabled:opacity-40 disabled:cursor-not-allowed py-[9px]"
          style={{ minHeight: "38px", maxHeight: "100px" }}
        />

        {isLoading ? (
          <button
            type="button"
            onClick={onStop}
            aria-label="Stop"
            title="Stop generation"
            className="w-8 h-8 rounded-sm flex-shrink-0 self-end mb-0.5 flex items-center justify-center bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 hover:border-red-500/50 transition-all duration-200 active:scale-95"
          >
            <span className="w-2.5 h-2.5 bg-red-400 rounded-[2px]" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!value.trim()}
            aria-label="Send"
            className="w-8 h-8 rounded-sm flex-shrink-0 self-end mb-0.5 flex items-center justify-center bg-[#00e5ff]/10 text-[#7df9ff] border border-[#00e5ff]/30 hover:bg-[#00e5ff] hover:text-black hover:border-[#00e5ff] hover:shadow-[0_0_12px_rgba(0,229,255,0.4)] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-[#00e5ff]/10 disabled:hover:text-[#7df9ff] disabled:hover:border-[#00e5ff]/30 disabled:hover:shadow-none transition-all duration-200 active:scale-95"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        )}
      </form>

      <div className="flex items-center justify-between mt-1.5 px-0.5 font-mono text-[9px] uppercase tracking-wider text-[#6a9aa6]">
        <span className={cn("inline-flex items-center gap-1.5", state.text)}>
          <span className={cn("w-1.5 h-1.5 rounded-full", state.dot, state.pulse && "animate-pulse")} />
          {agentState}
        </span>
        <span>
          {latencyMs !== null && <>lat {(latencyMs / 1000).toFixed(1)}s · </>}
          msg {messageCount}
        </span>
        <span className="hidden sm:block">/ commands · esc close</span>
      </div>
    </div>
  )
}
