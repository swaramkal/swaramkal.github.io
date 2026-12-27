'use client'

import { useEffect, useRef } from 'react'

// Fixed background layers: drifting aurora pools, light shafts, a dotted grid,
// a particle network on canvas, a cursor-following cyan glow, film grain and a
// vignette. All decorative.
type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
}

export function AmbientLayer() {
  const glowRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Soft spotlight that trails the cursor on precise pointers only.
  useEffect(() => {
    const glow = glowRef.current
    if (!glow) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let targetX = 0
    let targetY = 0

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0
          glow.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
          glow.style.opacity = '1'
        })
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  // Particle network on canvas; pauses when the tab is hidden and never starts
  // for visitors who prefer reduced motion.
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    // Data-saver visitors get the static background instead of an animated canvas.
    if (connection?.saveData) return
    let width = 0
    let height = 0
    let particles: Particle[] = []
    let frame = 0
    let running = false

    const seed = (count: number) => {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.4 + 0.6,
      }))
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, width < 700 ? 1.25 : 1.5)
      const prevWidth = width
      const prevHeight = height
      width = canvas.clientWidth
      height = canvas.clientHeight
      if (width === 0 || height === 0) return
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Keep existing particles (scaled to the new box) so mobile address-bar
      // resizes don't make the constellation jump to new positions.
      const desired = width < 700 ? 18 : 44
      if (particles.length === 0 || particles.length !== desired || prevWidth === 0 || prevHeight === 0) {
        seed(desired)
      } else if (width !== prevWidth || height !== prevHeight) {
        const scaleX = width / prevWidth
        const scaleY = height / prevHeight
        for (const p of particles) {
          p.x *= scaleX
          p.y *= scaleY
        }
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < -20) p.x = width + 20
        else if (p.x > width + 20) p.x = -20
        if (p.y < -20) p.y = height + 20
        else if (p.y > height + 20) p.y = -20
      }

      const max = 150
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < max) {
            ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / max) * 0.16})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (const p of particles) {
        ctx.fillStyle = 'rgba(34, 211, 238, 0.55)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      frame = requestAnimationFrame(draw)
    }

    const start = () => {
      if (running) return
      running = true
      frame = requestAnimationFrame(draw)
    }

    const stop = () => {
      running = false
      if (frame) cancelAnimationFrame(frame)
      frame = 0
    }

    const onVisibility = () => {
      if (document.hidden) stop()
      else if (!reduceQuery.matches) start()
    }

    const onReduceChange = () => {
      if (reduceQuery.matches) {
        stop()
        ctx.clearRect(0, 0, width, height)
      } else {
        start()
      }
    }

    resize()
    if (!reduceQuery.matches) start()

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    document.addEventListener('visibilitychange', onVisibility)
    reduceQuery.addEventListener('change', onReduceChange)

    return () => {
      stop()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      reduceQuery.removeEventListener('change', onReduceChange)
    }
  }, [])

  return (
    <div className="ambient" aria-hidden="true">
      <div className="amb-aurora amb-aurora-a" />
      <div className="amb-aurora amb-aurora-b" />
      <div className="amb-beams" />
      <div className="amb-grid" />
      <canvas ref={canvasRef} className="amb-canvas" />
      <div ref={glowRef} className="amb-glow" />
      <div className="amb-grain" />
      <div className="amb-vignette" />
    </div>
  )
}
