import type { ReactNode } from "react"
import { ChevronRight } from "lucide-react"

// Smith routes visitors with links like [View Projects](#projects); render those as actions.
const NAV_LINK = /\[(?:→\s*)?([^\]]+)\]\(\s*(#[^)\s]+)\s*\)/g

function NavAction({ label, anchor, onNavigate }: { label: string; anchor: string; onNavigate: () => void }) {
  return (
    <button
      onClick={() => {
        document.getElementById(anchor.replace(/^#/, ""))?.scrollIntoView({ behavior: "smooth", block: "start" })
        onNavigate()
      }}
      className="group inline-flex items-center gap-1.5 px-2.5 py-1 mt-2 rounded-sm bg-[#00e5ff]/10 border border-[#00e5ff]/40 text-[#c9fbff] hover:bg-[#00e5ff]/20 hover:border-[#00e5ff] font-mono text-[10px] font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer"
    >
      <span className="text-[#00b8d4] text-[9px]">action</span>
      <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
      {label}
    </button>
  )
}

const Text = ({ children }: { children: string }) => (
  <span className="whitespace-pre-wrap break-words">{children}</span>
)

export function ParsedMessage({ content, onNavigate }: { content: string; onNavigate: () => void }) {
  const nodes: ReactNode[] = []
  let cursor = 0

  for (const match of content.matchAll(NAV_LINK)) {
    const start = match.index ?? 0
    if (start > cursor) nodes.push(<Text key={`t${cursor}`}>{content.slice(cursor, start)}</Text>)
    nodes.push(<NavAction key={`n${start}`} label={match[1].trim()} anchor={match[2].trim()} onNavigate={onNavigate} />)
    cursor = start + match[0].length
  }
  if (cursor < content.length) nodes.push(<Text key={`t${cursor}`}>{content.slice(cursor)}</Text>)

  return <>{nodes}</>
}
