import type { CSSProperties } from 'react'
import { SectionHeading } from '@/components/portfolio/section-heading'
import { currently, education } from '@/lib/portfolio-data'

// Education timeline plus a sticky "Right now" card on wide screens.
export function JourneySection() {
  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="shell">
        <SectionHeading
          id="journey-title"
          index="04"
          label="Education"
          title={
            <>
              Learning in
              <br />
              <span className="accent">progress.</span>
            </>
          }
          note="Each step adds another layer of understanding."
        />

        <div className="journey-layout">
          <ol className="timeline">
            {education.map((item, index) => (
              <li
                className="timeline-item"
                key={item.title}
                data-reveal
                style={{ '--d': `${index * 90}ms` } as CSSProperties}
              >
                <div className="timeline-rail" aria-hidden="true">
                  <span className={`timeline-dot${item.status ? ' is-current' : ''}`} />
                </div>
                <div className="timeline-content">
                  <p className="timeline-period">
                    {item.period}
                    {item.status ? <span className="timeline-now">{item.status}</span> : null}
                  </p>
                  <h3>{item.title}</h3>
                  <p className="timeline-org">{item.institution}</p>
                  {item.note ? <p className="timeline-note">{item.note}</p> : null}
                </div>
              </li>
            ))}
          </ol>

          <aside className="journey-aside" data-reveal style={{ '--d': '160ms' } as CSSProperties}>
            <h3>Right now</h3>
            <p>
              {"I'm early in my journey on purpose — every semester, project and bug adds another layer of understanding."}
            </p>
            <ul>
              {currently.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
