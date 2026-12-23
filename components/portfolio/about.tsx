import type { CSSProperties } from 'react'
import { SectionHeading } from '@/components/portfolio/section-heading'
import { aboutStats, profileFacts } from '@/lib/portfolio-data'

// About: short introduction, three honest counters and a spec-sheet of facts.
export function AboutSection() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeading
          id="about-title"
          index="01"
          label="About"
          title={
            <>
              Curious by nature.
              <br />
              <span className="accent">Builder</span> by choice.
            </>
          }
          note="Learning the craft by building, breaking things and rebuilding them better."
        />

        <div className="about-grid">
          <div className="about-copy" data-reveal>
            <p className="about-lead">
              {"I'm a BCA undergraduate developing practical knowledge across programming, web development, databases, computer networking and AI tools."}
            </p>
            <p>
              I like knowing how things actually work — how data moves across a network, why a
              database schema holds up, what makes an interface feel effortless. That curiosity is
              what pulls me into new tools, new problems and the next project.
            </p>

            <ul className="about-stats">
              {aboutStats.map((stat, index) => (
                <li key={stat.label} data-reveal style={{ '--d': `${index * 90}ms` } as CSSProperties}>
                  <strong>{stat.value}</strong>
                  <span className="stat-label">{stat.label}</span>
                  <span className="stat-detail">{stat.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="about-card" data-reveal style={{ '--d': '140ms' } as CSSProperties}>
            <div className="about-card-head">
              <span>Profile</span>
              <span>Visakhapatnam, IN</span>
            </div>
            <dl className="facts">
              {profileFacts.map((fact) => (
                <div className="fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>
                    {fact.value}
                    <span>{fact.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
