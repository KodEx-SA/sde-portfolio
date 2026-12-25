import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Orb } from "./hud"

interface LauncherProps {
  open: boolean
  unread: number
  onToggle: () => void
}

export function Launcher({ open, unread, onToggle }: LauncherProps) {
  return (
    <button
      onClick={onToggle}
      aria-label={open ? "Close Smith" : "Open Smith"}
      className={cn(
        "fixed bottom-6 right-5 z-50 w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 ease-out",
        open
          ? "bg-[#00e5ff] border-[#7df9ff] text-black scale-95 rotate-90"
          : "bg-[#05090f] border-[#00e5ff]/45 text-[#7df9ff] hover:border-[#7df9ff] hover:scale-110 shadow-[0_0_0_4px_rgba(0,229,255,0.07),0_0_20px_rgba(0,229,255,0.2)] hover:shadow-[0_0_0_6px_rgba(0,229,255,0.12),0_0_32px_rgba(0,229,255,0.4)]",
      )}
    >
      {open ? <X className="w-5 h-5" /> : <Orb className="w-9 h-9" />}
      {!open && unread > 0 && (
        <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#00e5ff] text-black text-[10px] font-bold font-mono flex items-center justify-center border-2 border-[#05090f] animate-bounce">
          {unread}
        </span>
      )}
    </button>
  )
}
