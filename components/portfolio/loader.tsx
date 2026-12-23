'use client'

import { useEffect, useState, type CSSProperties } from 'react'

const STAGES = [
  { at: 0, label: 'Initialising signal' },
  { at: 28, label: 'Compiling projects' },
  { at: 55, label: 'Mapping the network' },
  { at: 80, label: 'Charging the interface' },
  { at: 100, label: 'Ready' },
] as const

// Title-card boot sequence: the surname fills with light as progress runs,
// then the whole screen lifts away like a shutter to reveal the site.
export function BootLoader() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const [removed, setRemoved] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true)
      setRemoved(true)
      return
    }

    let frame = 0
    const start = performance.now()
    const duration = 2000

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
    const timeout = window.setTimeout(() => setRemoved(true), 1000)
    return () => window.clearTimeout(timeout)
  }, [done])

  if (removed) return null

  const stage = STAGES.reduce<(typeof STAGES)[number]>(
    (current, item) => (progress >= item.at ? item : current),
    STAGES[0],
  )

  const vars = { '--p': progress / 100, '--pw': `${progress}%` } as CSSProperties

  return (
    <div className={`boot${done ? ' is-done' : ''}`} aria-hidden="true" style={vars}>
      <div className="boot-backdrop" />

      <div className="boot-inner">
        <div className="boot-top">
          <span className="boot-brand">
            Kintali<span>.</span>
          </span>
          <span>Portfolio — 2026</span>
        </div>

        <div className="boot-stage">
          <p className="boot-kicker">
            <i aria-hidden="true" />
            Entering the workspace
          </p>

          <div className="boot-word">
            <span className="boot-word-outline">Swaramkal</span>
            <span className="boot-word-fill">Swaramkal</span>
          </div>

          <div className="boot-meter">
            <span className="boot-meter-fill" />
          </div>

          <div className="boot-meta">
            <span className="boot-stage-label">{stage.label}</span>
            <span className="boot-count">{String(progress).padStart(3, '0')}</span>
          </div>
        </div>

        <div className="boot-foot">
          <span>Visakhapatnam, IN</span>
          <span className="boot-foot-mid">BCA · 2025 — Present</span>
          <span>Loading</span>
        </div>
      </div>
    </div>
  )
}
