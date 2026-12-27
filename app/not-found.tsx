import type { Metadata } from 'next'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { AmbientLayer } from '@/components/portfolio/ambient'
import { profile } from '@/lib/portfolio-data'

export const metadata: Metadata = {
  title: 'Page not found | Kintali Swaramkal',
  description:
    'The page you were looking for does not exist. Return to the portfolio of Kintali Swaramkal, a BCA undergraduate and aspiring software developer.',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <>
      <AmbientLayer />
      <main id="main-content" tabIndex={-1} className="not-found">
        <div className="shell">
          <a className="nav-brand" href="/" aria-label={`${profile.name} — back to the portfolio`}>
            <span className="nav-logo">
              KS<span>.</span>
            </span>
            <span className="nav-brand-name">{profile.name}</span>
          </a>

          <p className="kicker">
            <span className="kicker-index">404</span>
            <span className="kicker-line" aria-hidden="true" />
            Lost in the signal
          </p>

          <h1 className="section-title">
            This page <span className="accent">doesn&apos;t</span> exist.
          </h1>

          <p className="not-found-copy">
            The link may be outdated or mistyped. Head back to the portfolio to explore the work,
            toolkit and contact details.
          </p>

          <div className="not-found-actions">
            <a className="btn btn-primary btn-lg" href="/">
              <ArrowLeft size={17} aria-hidden="true" />
              Back to home
            </a>
            <a className="btn btn-ghost btn-lg" href={`mailto:${profile.email}`}>
              Email me
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </main>
    </>
  )
}
