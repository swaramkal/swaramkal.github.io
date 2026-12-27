import { ArrowUp, Mail } from 'lucide-react'
import { GithubIcon, InstagramIcon, LinkedinIcon } from '@/components/portfolio/brand-icons'
import { footerLinks, profile } from '@/lib/portfolio-data'

const LINK_ICONS = {
  Email: Mail,
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Instagram: InstagramIcon,
} as const

// Dark glass footer: quick social links at a glance, plus copyright and back-to-top.
export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-panel">
          <div className="footer-head">
            <div className="footer-intro">
              <p className="footer-kicker">
                KS<span>.</span> — Portfolio 2026
              </p>
              <p className="footer-line">Let&apos;s stay in touch.</p>
            </div>

            <ul className="footer-socials" aria-label="Social links">
              {footerLinks.map((link) => {
                const Icon = LINK_ICONS[link.label]
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      <Icon size={16} />
                      {link.label}
                      {link.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="footer-bottom">
            <p className="footer-copy">
              © {year} {profile.name}. Built with curiosity.
            </p>
            <a className="footer-top" href="#top">
              Back to top
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
