import type { CSSProperties, ReactNode } from 'react'

// Shared section header: numbered kicker, display title and an optional side note.
type SectionHeadingProps = {
  id: string
  index: string
  label: string
  title: ReactNode
  note?: string
}

export function SectionHeading({ id, index, label, title, note }: SectionHeadingProps) {
  return (
    <div className="section-head">
      <div className="section-head-main" data-reveal>
        <p className="kicker">
          <span className="kicker-index">{index}</span>
          <span className="kicker-line" aria-hidden="true" />
          {label}
        </p>
        <h2 className="section-title" id={id}>
          {title}
        </h2>
      </div>
      {note ? (
        <p className="section-note" data-reveal style={{ '--d': '120ms' } as CSSProperties}>
          {note}
        </p>
      ) : null}
    </div>
  )
}
