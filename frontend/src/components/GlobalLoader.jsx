import { useEffect, useMemo, useRef, useState } from 'react'
import { useIsFetching, useIsMutating } from '@tanstack/react-query'
import { useLocation } from 'react-router-dom'

// A lightweight, dependency-free global top progress bar inspired by NProgress.
// Shows during React Query network activity and across route changes.
export function GlobalLoader() {
  const isFetching = useIsFetching()
  const isMutating = useIsMutating()
  const location = useLocation()

  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)
  const timerRef = useRef(null)

  const active = useMemo(() => isFetching > 0 || isMutating > 0, [isFetching, isMutating])

  // Briefly show on route change to indicate navigation, even without requests
  useEffect(() => {
    setVisible(true)
    setProgress(0)
    const t1 = setTimeout(() => setProgress(60), 120)
    const t2 = setTimeout(() => setVisible(false), 400)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [location.pathname, location.search])

  // Drive progress animation for network activity
  useEffect(() => {
    if (active) {
      setVisible(true)
      // Start incremental progress up to 90%
      if (!timerRef.current) {
        timerRef.current = setInterval(() => {
          setProgress((p) => {
            const next = p + Math.random() * 15
            return next < 90 ? next : 90
          })
        }, 200)
      }
    } else {
      // Complete and fade out
      setProgress(100)
      setTimeout(() => setVisible(false), 250)
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      // Reset after fade to avoid flash on next show
      const resetTimer = setTimeout(() => setProgress(0), 600)
      return () => clearTimeout(resetTimer)
    }
  }, [active])

  if (!visible) return null

  return (
    <div className="fixed inset-x-0 top-0 z-[1000]">
      <div
        className="h-1 bg-gradient-to-r from-primary via-primary/60 to-primary rounded-r-full shadow-[0_0_10px_rgba(79,70,229,0.5)] transition-[width] duration-200 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
      {/* small spinner at top-right while active requests running */}
      {(isFetching > 0 || isMutating > 0) && (
        <div className="absolute right-3 top-2 h-4 w-4 border-2 border-primary/40 border-t-primary rounded-full animate-spin" />
      )}
    </div>
  )
}


