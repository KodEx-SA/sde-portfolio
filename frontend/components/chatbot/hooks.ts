/* eslint-disable react-hooks/set-state-in-effect -- these hooks derive UI state from chat status transitions */
import { useCallback, useEffect, useRef, useState } from "react"
import type { ChatStatus } from "ai"
import { formatTime } from "./utils"

/** Records the time each message first appeared (the chat SDK doesn't store timestamps). */
export function useMessageStamps(messages: ReadonlyArray<{ id: string }>) {
  const [stamps, setStamps] = useState<Record<string, string>>({})

  useEffect(() => {
    setStamps((prev) => {
      const missing = messages.filter((m) => !prev[m.id])
      if (missing.length === 0) return prev
      const next = { ...prev }
      for (const m of missing) next[m.id] = formatTime()
      return next
    })
  }, [messages])

  const reset = useCallback(() => setStamps({}), [])
  return { stamps, reset }
}

/** Real time-to-first-token (ms) of the most recent request. */
export function useResponseLatency(status: ChatStatus) {
  const [latency, setLatency] = useState<number | null>(null)
  const sentAt = useRef<number | null>(null)
  const gotFirstToken = useRef(false)

  useEffect(() => {
    if (status === "submitted") {
      sentAt.current = performance.now()
      gotFirstToken.current = false
    } else if (status === "streaming" && sentAt.current !== null && !gotFirstToken.current) {
      gotFirstToken.current = true
      setLatency(performance.now() - sentAt.current)
    } else if (status === "ready" || status === "error") {
      sentAt.current = null
    }
  }, [status])

  const reset = useCallback(() => setLatency(null), [])
  return { latency, reset }
}

/** Counts replies that finished while the console was closed. Clears when it opens. */
export function useUnreadReplies(status: ChatStatus, isOpen: boolean) {
  const [unread, setUnread] = useState(0)
  const previous = useRef(status)
  const openRef = useRef(isOpen)

  useEffect(() => {
    openRef.current = isOpen
    if (isOpen) setUnread(0)
  }, [isOpen])

  useEffect(() => {
    const was = previous.current
    previous.current = status
    const finished = status === "ready" && (was === "streaming" || was === "submitted")
    if (finished && !openRef.current) setUnread((n) => n + 1)
  }, [status])

  return unread
}
