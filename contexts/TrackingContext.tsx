"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

interface TrackingContextType {
  sessionId: string | null
  trackStep: (step: number, question: string, answer: any) => void
}

const TrackingContext = createContext<TrackingContextType | undefined>(undefined)

export function TrackingProvider({ children }: { children: React.ReactNode }) {
  const [sessionId, setSessionId] = useState<string | null>(null)

  // Generate and persist sessionId on mount
  useEffect(() => {
    let storedSessionId = localStorage.getItem("quiz_session_id")

    if (!storedSessionId) {
      // Generate new session ID
      storedSessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem("quiz_session_id", storedSessionId)
    }

    setSessionId(storedSessionId)
  }, [])

  const trackStep = (step: number, question: string, answer: any) => {
    if (!sessionId) {
      console.warn("[v0] Session ID not yet initialized")
      return
    }

    const payload = {
      sessionId,
      step,
      question,
      answer,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
    }

    // Use sendBeacon if available (more reliable for page unload events)
    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(payload)], { type: "application/json" })
      navigator.sendBeacon("/api/quiz-proxy", blob)
    } else {
      // Fallback to fetch with keepalive
      fetch("/api/quiz-proxy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch((error) => {
        console.error("[v0] Failed to track step:", error)
      })
    }
  }

  return <TrackingContext.Provider value={{ sessionId, trackStep }}>{children}</TrackingContext.Provider>
}

export function useTracking() {
  const context = useContext(TrackingContext)
  if (context === undefined) {
    throw new Error("useTracking must be used within a TrackingProvider")
  }
  return context
}
