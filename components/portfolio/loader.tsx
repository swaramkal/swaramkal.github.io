'use client'

import { useEffect, useState } from 'react'

// Full-screen boot sequence: glowing KS initials, a progress line and a ~2s hold
// before fading into the site. Purely decorative, so it stays hidden from AT.
export function BootLoader() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const [removed, setRemoved] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true)
      return
    }

    let frame = 0
    const start = performance.now()
    const duration = 1900

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setProgress(Math.round(100 * (1 - Math.pow(1 - t, 3))))
      if (t < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        setDone(true)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (!done) return
    const timeout = window.setTimeout(() => setRemoved(true), 900)
    return () => window.clearTimeout(timeout)
  }, [done])

  if (removed) return null

  return (
    <div className={`boot${done ? ' is-done' : ''}`} aria-hidden="true">
      <div className="boot-glow" />
      <div className="boot-lines">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="boot-inner">
        <p className="boot-mark">
          KS<span>.</span>
        </p>
        <div className="boot-bar">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <p className="boot-meta">
          <span>Loading Swaramkal&apos;s world…</span>
          <span className="boot-count">{String(progress).padStart(3, '0')}</span>
        </p>
      </div>
    </div>
  )
}
