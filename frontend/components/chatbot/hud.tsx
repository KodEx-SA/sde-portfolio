import type { ReactNode } from "react"
import type { AgentState } from "./types"

/** Tailwind classes for each agent state (text colour, dot colour, whether the dot pulses). */
export const AGENT_STATE_STYLE: Record<AgentState, { text: string; dot: string; pulse: boolean }> = {
  STANDBY: { text: "text-[#00b8d4]", dot: "bg-[#00b8d4]", pulse: false },
  PROCESSING: { text: "text-[#ffb86c]", dot: "bg-[#ffb86c]", pulse: true },
  RESPONDING: { text: "text-[#00e5ff]", dot: "bg-[#00e5ff]", pulse: true },
  FAULT: { text: "text-[#ff6b6b]", dot: "bg-[#ff6b6b]", pulse: false },
}

export function TypingDots() {
  return (
    <span className="inline-flex items-center gap-[3px] px-1 py-0.5" aria-label="Smith is thinking">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 bg-[#7df9ff]/70 animate-bounce"
          style={{ animationDelay: `${i * 160}ms`, animationDuration: "1s" }}
        />
      ))}
    </span>
  )
}

/** Compact square control used in the console title bar. */
export function HudButton({ onClick, title, children }: { onClick: () => void; title: string; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      title={title}
      aria-label={title}
      className="w-6 h-6 flex items-center justify-center rounded-sm border border-[#00e5ff]/25 text-[#7fb8c4] hover:text-[#04070d] hover:bg-[#00e5ff] hover:border-[#00e5ff] transition-colors duration-150"
    >
      {children}
    </button>
  )
}

/** Small animated reactor used as the launcher icon. Animations live in globals.css. */
export function Orb({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true" focusable="false">
      <g stroke="#00e5ff">
        <g className="reactor-cw" style={{ transformOrigin: "24px 24px" }}>
          <circle cx="24" cy="24" r="20" strokeWidth="1.5" strokeDasharray="4 5" />
        </g>
        <g className="reactor-ccw" style={{ transformOrigin: "24px 24px" }}>
          <circle cx="24" cy="24" r="14" strokeWidth="2" strokeDasharray="18 6" />
        </g>
      </g>
      <circle className="reactor-core" cx="24" cy="24" r="5" fill="#00e5ff" />
    </svg>
  )
}
