import type { CSSProperties } from 'react'
import { SectionHeading } from '@/components/portfolio/section-heading'
import { interests, toolkit, waysOfWorking } from '@/lib/portfolio-data'

// Toolkit: technical groups as a slash-separated index, then softer skills and
// interests as chips. Everything here mirrors the previous site's skill list.
export function ToolkitSection() {
  return (
    <section id="toolkit" className="section" aria-labelledby="toolkit-title">
      <div className="shell">
        <SectionHeading
          id="toolkit-title"
          index="03"
          label="Toolkit"
          title={
            <>
              A growing
              <br />
              <span className="accent">toolkit.</span>
            </>
          }
          note="The languages, systems and habits I'm building on — listed honestly, including what's still in progress."
        />

        <div className="toolkit-grid">
          {toolkit.map((group, index) => (
            <article
              className="tool-group"
              key={group.label}
              data-reveal
              style={{ '--d': `${index * 60}ms` } as CSSProperties}
            >
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="toolkit-extra">
          <div className="toolkit-extra-block" data-reveal>
            <h3>Ways of working</h3>
            <ul className="chip-row">
              {waysOfWorking.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="toolkit-extra-block" data-reveal style={{ '--d': '120ms' } as CSSProperties}>
            <h3>What interests me</h3>
            <ul className="chip-row chip-row-ghost">
              {interests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
