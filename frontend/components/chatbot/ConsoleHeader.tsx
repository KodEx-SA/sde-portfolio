import { Maximize2, Minimize2, Minus, RotateCcw, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { HudButton, AGENT_STATE_STYLE } from "./hud"
import { MODEL_LABEL } from "./config"
import type { AgentState } from "./types"

interface ConsoleHeaderProps {
  session: string
  agentState: AgentState
  minimised: boolean
  maximised: boolean
  onReset: () => void
  onToggleMinimise: () => void
  onToggleMaximise: () => void
  onClose: () => void
}

export function ConsoleHeader({
  session, agentState, minimised, maximised,
  onReset, onToggleMinimise, onToggleMaximise, onClose,
}: ConsoleHeaderProps) {
  const state = AGENT_STATE_STYLE[agentState]

  return (
    <div
      className="relative z-10 flex items-center gap-3 px-3.5 py-2 border-b border-[#00e5ff]/20 bg-[#08111a]/95 flex-shrink-0 select-none"
      style={{ minHeight: "44px" }}
    >
      <div className="flex-1 min-w-0 leading-tight">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#00e5ff] truncate">
            SMITH <span className="text-[#0097a7]">{"//"}</span> AGENT CONSOLE
          </span>
          <span className={cn("hidden sm:inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-widest", state.text)}>
            <span className={cn("w-1 h-1 rounded-full", state.dot, state.pulse && "animate-pulse")} />
            {agentState}
          </span>
        </div>
        {!minimised && (
          <div className="font-mono text-[9px] text-[#6a9aa6] truncate">
            session #{session} · {MODEL_LABEL}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 flex-shrink-0">
        <HudButton onClick={onReset} title="New session"><RotateCcw className="w-3 h-3" /></HudButton>
        <HudButton onClick={onToggleMinimise} title={minimised ? "Expand" : "Minimise"}><Minus className="w-3 h-3" /></HudButton>
        <HudButton onClick={onToggleMaximise} title={maximised ? "Restore" : "Maximise"}>
          {maximised ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
        </HudButton>
        <HudButton onClick={onClose} title="Close"><X className="w-3 h-3" /></HudButton>
      </div>
    </div>
  )
}
