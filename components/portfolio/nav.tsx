'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/portfolio/brand-icons'
import { navItems, profile } from '@/lib/portfolio-data'

const FOCUSABLE = 'a[href], button:not([disabled])'

// Fixed glass navigation: scroll progress bar, active-section highlighting,
// and a full-screen menu on small screens (Escape closes it, Tab stays inside
// the menu and the page behind it is made inert while it is open).
export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const progressRef = useRef<HTMLSpanElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const progress = max > 0 ? Math.min(1, doc.scrollTop / max) : 0
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`
      }
      setScrolled(doc.scrollTop > 24)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))

    const onTop = () => {
      if (window.scrollY < window.innerHeight * 0.4) setActive('')
    }
    window.addEventListener('scroll', onTop, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onTop)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const previousFocus = document.activeElement as HTMLElement | null
    const root = document.documentElement
    root.classList.add('no-scroll')

    const background = Array.from(
      document.querySelectorAll<HTMLElement>('main, footer, .ambient, .skip-link'),
    )
    background.forEach((el) => {
      el.inert = true
    })

    const getFocusable = () =>
      Array.from(headerRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(
        (el) => el.getClientRects().length > 0,
      )

    menuRef.current?.querySelector<HTMLElement>('.nav-menu-list a')?.focus({ preventScroll: true })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return

      const items = getFocusable()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    const desktop = window.matchMedia('(min-width: 901px)')
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false)
    }
    desktop.addEventListener('change', onBreakpoint)

    return () => {
      root.classList.remove('no-scroll')
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
      background.forEach((el) => {
        el.inert = false
      })
      previousFocus?.focus?.({ preventScroll: true })
    }
  }, [open])

  return (
    <header
      ref={headerRef}
      className={`site-nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}
    >
      <span className="nav-progress" aria-hidden="true">
        <span ref={progressRef} />
      </span>

      <div className="nav-shell">
        <a
          className="nav-brand"
          href="#top"
          aria-label={`${profile.name} — back to top`}
          onClick={() => setOpen(false)}
        >
          <span className="nav-logo">
            KS<span>.</span>
          </span>
          <span className="nav-brand-name">{profile.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="nav-actions">
          <a className="nav-cta" href="#contact">
            {"Let's talk"}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            className={`nav-burger${open ? ' is-open' : ''}`}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      {open ? (
        <div
          ref={menuRef}
          className="nav-menu"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <nav aria-label="Mobile">
            <ul className="nav-menu-list">
              {navItems.map((item, index) => {
                const isActive = active === item.id
                return (
                  <li key={item.id} style={{ ['--i' as string]: index }}>
                    <a
                      href={`#${item.id}`}
                      className={isActive ? 'is-active' : undefined}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <span className="nav-menu-index">{String(index + 1).padStart(2, '0')}</span>
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="nav-menu-foot">
            <a href={`mailto:${profile.email}`} onClick={() => setOpen(false)}>
              {profile.email}
            </a>
            <div className="nav-menu-socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                <GithubIcon size={18} />
                GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                <LinkedinIcon size={18} />
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
