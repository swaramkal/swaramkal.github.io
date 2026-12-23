'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'ks-booted'
const PROGRESS_MS = 1500
const LIFT_MS = 950

type BootPhase = 'loading' | 'revealing' | 'done'

type BootProgress = {
  progress: number
  phase: BootPhase
  removed: boolean
}

type BootStage = {
  ready: boolean
  animateHero: boolean
  skipped: boolean
}

const ProgressContext = createContext<BootProgress>({ progress: 100, phase: 'done', removed: true })
const StageContext = createContext<BootStage>({ ready: true, animateHero: false, skipped: true })

export function useBootProgress() {
  return useContext(ProgressContext)
}

export function useBootStage() {
  return useContext(StageContext)
}

declare global {
  interface Window {
    __ksBootFallback?: number
    __ksBlockScroll?: () => void
    __ksUnlockScroll?: () => void
    __ksScrollStop?: {
      stop: (event: Event) => void
      onKey: (event: KeyboardEvent) => void
      onScroll: () => void
    } | null
  }
}

// Owns the title-card intro: locks the page while it runs, plays the progress
// bar, lifts the shutter and finally hands control to the hero. Repeat visits
// in the same tab, deep links and reduced-motion visitors skip it entirely.
export function BootProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<BootPhase>('loading')
  const [removed, setRemoved] = useState(false)
  const [animateHero, setAnimateHero] = useState(false)
  const [skipped, setSkipped] = useState(false)

  useEffect(() => {
    const root = document.documentElement

    if (window.__ksBootFallback) {
      window.clearTimeout(window.__ksBootFallback)
      window.__ksBootFallback = undefined
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const skip = reduced || root.classList.contains('boot-skip')

    if (skip) {
      root.classList.remove('is-booting')
      root.classList.add('boot-skip')
      window.__ksUnlockScroll?.()
      if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'auto'
      setProgress(100)
      setPhase('done')
      setRemoved(true)
      setSkipped(true)
      const smoothTimer = window.setTimeout(() => root.classList.remove('is-initial'), 500)
      return () => window.clearTimeout(smoothTimer)
    }

    root.classList.add('is-booting')
    if (window.__ksBlockScroll) {
      window.__ksBlockScroll()
    } else {
      // Fallback when the inline head script could not run: block scroll input
      // and snap the page back to the top until the intro releases it.
      const stop = (event: Event) => event.preventDefault()
      const keys = new Set([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'])
      const onKey = (event: KeyboardEvent) => {
        if (keys.has(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey) {
          event.preventDefault()
        }
      }
      const onScroll = () => {
        if (window.scrollY !== 0) window.scrollTo(0, 0)
      }
      window.__ksScrollStop = { stop, onKey, onScroll }
      window.addEventListener('wheel', stop, { passive: false })
      window.addEventListener('touchmove', stop, { passive: false })
      window.addEventListener('keydown', onKey)
      window.addEventListener('scroll', onScroll, { passive: true })
      window.__ksUnlockScroll = () => {
        window.removeEventListener('wheel', stop)
        window.removeEventListener('touchmove', stop)
        window.removeEventListener('keydown', onKey)
        window.removeEventListener('scroll', onScroll)
        window.__ksScrollStop = null
      }
    }
    window.scrollTo(0, 0)

    // Keep keyboard focus out of the page while the shutter is down.
    const pageChrome = Array.from(
      document.querySelectorAll<HTMLElement>('main, .site-nav, .site-footer, .skip-link'),
    )
    pageChrome.forEach((el) => {
      el.inert = true
    })
    const releasePage = () => {
      pageChrome.forEach((el) => {
        el.inert = false
      })
    }

    const start = performance.now()
    let frame = 0
    let liftTimer = 0

    const finish = () => {
      root.classList.remove('is-booting')
      root.classList.remove('is-initial')
      window.__ksUnlockScroll?.()
      releasePage()
      try {
        window.sessionStorage.setItem(STORAGE_KEY, '1')
      } catch {
        // Storage can be blocked (private mode); the intro simply replays next visit.
      }
      if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'auto'
      setPhase('done')
      setRemoved(true)
    }

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / PROGRESS_MS)
      const value = Math.round(100 * (1 - Math.pow(1 - t, 3)))
      setProgress(value)
      if (t < 1) {
        frame = requestAnimationFrame(tick)
        return
      }
      setProgress(100)
      setPhase('revealing')
      setAnimateHero(true)
      liftTimer = window.setTimeout(finish, LIFT_MS)
    }

    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(liftTimer)
      root.classList.remove('is-booting')
      root.classList.remove('is-initial')
      window.__ksUnlockScroll?.()
      releasePage()
    }
  }, [])

  const progressValue = useMemo<BootProgress>(
    () => ({ progress, phase, removed }),
    [progress, phase, removed],
  )

  const stageValue = useMemo<BootStage>(
    () => ({ ready: phase !== 'loading', animateHero, skipped }),
    [phase, animateHero, skipped],
  )

  return (
    <StageContext.Provider value={stageValue}>
      <ProgressContext.Provider value={progressValue}>{children}</ProgressContext.Provider>
    </StageContext.Provider>
  )
}
