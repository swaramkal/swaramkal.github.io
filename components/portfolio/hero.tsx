'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowDown, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { heroTagline, profile, tickerItems } from '@/lib/portfolio-data'

const LAST_NAME = profile.lastName

// Types the surname after the boot screen lifts. The first client render keeps
// the full name so the statically exported HTML still contains it for SEO.
function useTypedLastName() {
  const [text, setText] = useState<string>(LAST_NAME)
  const [done, setDone] = useState(true)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    setText('')
    setDone(false)
    let index = 0

    let timer = window.setTimeout(function step() {
      index += 1
      setText(LAST_NAME.slice(0, index))
      if (index >= LAST_NAME.length) {
        setDone(true)
        return
      }
      timer = window.setTimeout(step, 82)
    }, 1650)

    return () => window.clearTimeout(timer)
  }, [])

  return { text, done }
}

const delay = (i: number) => ({ ['--i' as string]: i }) as CSSProperties

// Hero: monumental name (surname types in after the boot screen), tagline,
// glass terminal + location/status card, scroll cue and the interests ticker.
export function HeroSection() {
  const typed = useTypedLastName()

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="shell hero-shell">
        <p className="hero-topline hero-anim" style={delay(0)}>
          <span className="hero-status">
            <i aria-hidden="true" />
            Portfolio · Visakhapatnam, India
          </span>
          <span className="hero-edition">Edition — 2026</span>
        </p>

        <h1 id="hero-title" className="hero-name" aria-label={profile.name}>
          <span className="hero-anim line-1" style={delay(1)} aria-hidden="true">
            {profile.firstName}
          </span>
          <span className="hero-anim line-2" style={delay(2)} aria-hidden="true">
            <span className="hero-typed">{typed.text}</span>
            {typed.done ? <i>.</i> : <span className="hero-name-caret" />}
          </span>
        </h1>

        <div className="hero-body">
          <div className="hero-intro">
            <p className="hero-tagline hero-anim" style={delay(3)}>
              <span>{heroTagline[0]}</span>
              <i aria-hidden="true" />
              <span>{heroTagline[1]}</span>
            </p>

            <p className="hero-copy hero-anim" style={delay(4)}>
              I build small, practical things for the web while learning the fundamentals —
              programming, databases and computer networks — one project at a time.
            </p>

            <div className="hero-actions hero-anim" style={delay(5)}>
              <a className="btn btn-primary btn-lg" href="#work">
                Explore my work
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a className="btn btn-ghost btn-lg" href={`mailto:${profile.email}`}>
                <Mail size={17} aria-hidden="true" />
                Email me
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-aside hero-anim" style={delay(4)}>
            <div
              className="terminal"
              role="img"
              aria-label="Terminal illustration: whoami returns bca_undergraduate; focus is software, web and networking; Python is learning in progress."
            >
              <div className="terminal-bar">
                <i />
                <i />
                <i />
                <p>swaramkal — zsh</p>
              </div>
              <div className="terminal-body">
                <p>
                  <span className="t-path">~/portfolio</span> <span className="t-prompt">$</span>{' '}
                  <span className="t-cmd">whoami</span>
                </p>
                <p className="t-out">bca_undergraduate</p>
                <p>
                  <span className="t-path">~/portfolio</span> <span className="t-prompt">$</span>{' '}
                  <span className="t-cmd">cat focus.txt</span>
                </p>
                <p className="t-out">software · web · networks</p>
                <p>
                  <span className="t-path">~/portfolio</span> <span className="t-prompt">$</span>{' '}
                  <span className="t-cmd">python --version</span>
                </p>
                <p className="t-out t-out-live">
                  learning in progress
                  <span className="t-caret" />
                </p>
              </div>
            </div>

            <div className="hero-glass">
              <span className="hero-glass-item">
                <MapPin size={15} aria-hidden="true" />
                Visakhapatnam, Andhra Pradesh
              </span>
              <span className="hero-glass-item hero-glass-status">
                <i aria-hidden="true" />
                Open to internships
              </span>
            </div>
          </div>
        </div>

        <div className="hero-foot hero-anim" style={delay(6)}>
          <a className="hero-cue" href="#about">
            Scroll to explore
            <ArrowDown size={14} aria-hidden="true" />
          </a>
          <ul className="hero-meta">
            <li>BCA · 2025 – Present</li>
            <li>English · Telugu</li>
            <li>Learning Python</li>
          </ul>
        </div>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((group) => (
            <div className="ticker-group" key={group}>
              {tickerItems.map((item) => (
                <span className="ticker-item" key={item}>
                  {item}
                  <i />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
