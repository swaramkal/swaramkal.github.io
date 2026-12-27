'use client'

import { useState, type CSSProperties, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react'
import { GithubIcon, InstagramIcon, LinkedinIcon } from '@/components/portfolio/brand-icons'
import { profile } from '@/lib/portfolio-data'

// Contact: direct links (email, call, GitHub, LinkedIn, Instagram, location) plus the
// Formspree-backed message form and a glass-framed portrait plate.
type FormStatus = 'idle' | 'sending' | 'success' | 'error'

export function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [statusText, setStatusText] = useState('')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  // Posts to the same Formspree endpoint the previous site used, so messages
  // keep landing in the same inbox even though the UI is new.
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    setStatusText('')

    try {
      const response = await fetch(profile.formEndpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })

      if (response.ok) {
        setStatus('success')
        setStatusText('Message sent successfully! Thank you for reaching out — I will get back to you soon.')
        form.reset()
      } else {
        setStatus('error')
        setStatusText("Your message couldn't be sent right now. Please try again, or email me directly.")
      }
    } catch {
      setStatus('error')
      setStatusText('Network error. Please check your connection and try again.')
    }
  }

  return (
    <section id="contact" className="section section-contact" aria-labelledby="contact-title">
      <div className="shell">
        <div className="contact-grid">
          <div className="contact-main">
            <p className="kicker" data-reveal>
              <span className="kicker-index">05</span>
              <span className="kicker-line" aria-hidden="true" />
              Contact
            </p>

            <h2 className="contact-title" id="contact-title" data-reveal>
              Let&apos;s build
              <br />
              something <span className="accent">useful.</span>
            </h2>

            <p className="contact-lead" data-reveal style={{ '--d': '80ms' } as CSSProperties}>
              Have a role, an idea or a question? I&apos;m early in my career and always glad to talk
              about software, internships — or a problem worth solving. Send a message below or
              reach out directly.
            </p>

            <div className="contact-actions" data-reveal style={{ '--d': '140ms' } as CSSProperties}>
              <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
                <Mail size={18} aria-hidden="true" />
                {profile.email}
              </a>
              <button className="btn btn-ghost btn-lg" type="button" onClick={copyEmail}>
                {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>

            <ul className="contact-links" data-reveal style={{ '--d': '180ms' } as CSSProperties}>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <GithubIcon size={18} />
                  <span>GitHub</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedinIcon size={18} />
                  <span>LinkedIn</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={profile.instagram} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon size={18} />
                  <span>{profile.instagramHandle}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  className="contact-call"
                  href={profile.phoneHref}
                  aria-label={`Call ${profile.name}`}
                >
                  <Phone size={17} aria-hidden="true" />
                  <span>Call</span>
                </a>
              </li>
              <li className="contact-loc">
                <MapPin size={17} aria-hidden="true" />
                <span>Visakhapatnam, India</span>
              </li>
            </ul>

            <div className="contact-form-wrap" data-reveal style={{ '--d': '220ms' } as CSSProperties}>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      required
                      maxLength={100}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                      maxLength={150}
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="What would you like to discuss?"
                    required
                    maxLength={150}
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Write your message here…"
                    required
                    maxLength={3000}
                  />
                </div>

                {/* Honeypot field for Formspree: real visitors never see or fill it. */}
                <input className="hp-field" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                <div className="form-actions">
                  <button className="btn btn-primary" type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : 'Send message'}
                    <Mail size={16} aria-hidden="true" />
                  </button>
                  <p
                    className={`form-status${status === 'success' ? ' is-success' : ''}${status === 'error' ? ' is-error' : ''}`}
                    role="status"
                    aria-live="polite"
                  >
                    {statusText || 'Your message goes straight to my inbox. I usually reply within a day or two.'}
                  </p>
                </div>
              </form>
            </div>
          </div>

          <aside className="contact-side" data-reveal style={{ '--d': '120ms' } as CSSProperties}>
            <div className="id-frame">
              <div className="id-card">
                <div className="id-top">
                  <span>Portfolio / 2026</span>
                  <span>IN · AP</span>
                </div>

                <div className="id-photo">
                  {profile.photo ? (
                    // Drop a portrait at public/photo.jpg and set profile.photo in lib/portfolio-data.ts.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
                  ) : (
                    <span className="id-monogram" aria-hidden="true">
                      KS<span>.</span>
                    </span>
                  )}
                </div>

                <span className="id-scan" aria-hidden="true" />

                <div className="id-bottom">
                  <div className="id-name">
                    <strong>{profile.name}</strong>
                    <span>BCA undergraduate · Aspiring developer</span>
                  </div>
                  <span className="id-tag">Open to work</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
