'use client'

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { GithubIcon } from '@/components/portfolio/brand-icons'
import { ProjectPreview } from '@/components/portfolio/project-preview'
import { SectionHeading } from '@/components/portfolio/section-heading'
import { profile, projects, type Project } from '@/lib/portfolio-data'

function CaseStudy({ project }: { project: Project }) {
  return (
    <div className="case-panel">
      <header className="case-head">
        <div>
          <p className="kicker">
            <span className="kicker-index">{project.index}</span>
            <span className="kicker-line" aria-hidden="true" />
            {project.kind}
          </p>
          <h3 className="case-title" id="case-title">
            {project.title}
          </h3>
        </div>
        <button
          className="case-close"
          type="button"
          aria-label="Close case study"
          autoFocus
          onClick={(event) => {
            const dialog = event.currentTarget.closest('dialog')
            dialog?.close()
          }}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </header>

      <div className="case-body">
        <div className="case-visual">
          <ProjectPreview kind={project.preview} />
          <ul className="case-tags" aria-label="Approach">
            {project.approach.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>

        <div className="case-sections">
          <section>
            <h4>The idea</h4>
            <p>{project.idea}</p>
          </section>
          <section>
            <h4>The problem</h4>
            <p>{project.problem}</p>
          </section>
          <section>
            <h4>What I mapped</h4>
            <ul>
              {project.mapped.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h4>Outcome &amp; next step</h4>
            <p>{project.outcome}</p>
          </section>
        </div>
      </div>
    </div>
  )
}

// Selected work: pointer-tilted glass cards with a native <dialog> case study.
// Native dialogs give us focus trapping, Escape handling and a backdrop for free.
export function WorkSection() {
  const [openId, setOpenId] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const active = projects.find((project) => project.id === openId) ?? null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (active && !dialog.open) dialog.showModal()
    else if (!active && dialog.open) dialog.close()
  }, [active])

  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    root.classList.add('no-scroll')
    return () => {
      root.classList.remove('no-scroll')
    }
  }, [active])

  const handleMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    card.style.setProperty('--ry', `${(x - 0.5) * 4}deg`)
    card.style.setProperty('--rx', `${(0.5 - y) * 4}deg`)
    card.style.setProperty('--mx', `${x * 100}%`)
    card.style.setProperty('--my', `${y * 100}%`)
  }

  const handleLeave = (event: ReactPointerEvent<HTMLElement>) => {
    const card = event.currentTarget
    card.style.removeProperty('--rx')
    card.style.removeProperty('--ry')
  }

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="shell">
        <SectionHeading
          id="work-title"
          index="02"
          label="Selected work"
          title={
            <>
              Things I&apos;ve <span className="accent">designed</span>
              <br />
              &amp; built.
            </>
          }
          note="Concept projects and hands-on experiments — each one made to understand how real software comes together."
        />

        <div className="work-list">
          {projects.map((project, index) => (
            <div
              className="work-item"
              key={project.id}
              data-reveal
              style={{ '--d': `${index * 80}ms` } as CSSProperties}
            >
              <article
                className="project-card"
                aria-labelledby={`${project.id}-title`}
                onPointerMove={handleMove}
                onPointerLeave={handleLeave}
              >
                <div className="project-info">
                  <div className="project-top">
                    <span className="project-index">{project.index}</span>
                    <span className="project-kind">{project.kind}</span>
                    <span className="project-status">{project.status}</span>
                  </div>

                  <h3 className="project-title" id={`${project.id}-title`}>
                    {project.title}
                  </h3>
                  <p className="project-summary">{project.summary}</p>

                  <ul className="project-stack" aria-label="Approach">
                    {project.approach.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className="project-actions">
                    <button
                      className="btn btn-primary btn-sm"
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => setOpenId(project.id)}
                    >
                      Open case study
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                    {project.link ? (
                      <a
                        className="btn btn-ghost btn-sm"
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GithubIcon size={15} />
                        View on GitHub
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : null}
                  </div>
                </div>

                <div className="project-visual">
                  <ProjectPreview kind={project.preview} />
                </div>
              </article>
            </div>
          ))}
        </div>

        <p className="work-more" data-reveal>
          More practice builds and experiments live on{' '}
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>

      <dialog
        ref={dialogRef}
        className="case-dialog"
        aria-labelledby="case-title"
        onClose={() => setOpenId(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close()
        }}
      >
        {active ? <CaseStudy key={active.id} project={active} /> : null}
      </dialog>
    </section>
  )
}
