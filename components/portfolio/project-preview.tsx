// Miniature product previews drawn purely with markup + CSS, so each project
// card shows what the concept actually is without shipping screenshot images.
import type { ProjectPreviewKind } from '@/lib/portfolio-data'

const HEADERS: Record<ProjectPreviewKind, { title: string; pill: string; foot: string[] }> = {
  bridge: { title: 'Hire Bridge', pill: 'matching', foot: ['Discover', 'Connect', 'Apply'] },
  taxi: { title: 'Mana Taxi', pill: 'booking', foot: ['Customer', 'Driver', 'Admin'] },
  web: { title: 'Web practice', pill: 'html', foot: ['Structure', 'Layout', 'Details'] },
}

function PreviewBody({ kind }: { kind: ProjectPreviewKind }) {
  if (kind === 'bridge') {
    return (
      <div className="pv-bridge-stage">
        <div className="pv-node">
          <span className="pv-node-tag">Connect</span>
          <strong>Job seekers</strong>
          <i />
          <i />
        </div>
        <div className="pv-link">
          <span />
          <span />
          <span />
        </div>
        <div className="pv-node pv-node-accent">
          <span className="pv-node-tag">Discover</span>
          <strong>Employers</strong>
          <i />
          <i />
        </div>
      </div>
    )
  }

  if (kind === 'taxi') {
    return (
      <div className="pv-ride">
        <div className="pv-field">
          <span className="pv-dot pv-dot-cyan" />
          <span>Pickup · Visakhapatnam</span>
        </div>
        <div className="pv-field">
          <span className="pv-dot" />
          <span>Drop · Destination</span>
        </div>
        <div className="pv-driver">
          <span className="pv-avatar">D</span>
          <div>
            <strong>Driver assigned</strong>
            <span className="pv-sub">Waiting for acceptance…</span>
          </div>
          <span className="pv-badge">Accept</span>
        </div>
      </div>
    )
  }

  return (
    <div className="pv-browser">
      <div className="pv-browser-bar">
        <i />
        <i />
        <i />
        <span>my-page.html</span>
      </div>
      <div className="pv-page">
        <span className="pv-bar pv-bar-short" />
        <span className="pv-bar pv-bar-hero" />
        <div className="pv-cards">
          <span className="pv-card" />
          <span className="pv-card" />
        </div>
      </div>
    </div>
  )
}

export function ProjectPreview({ kind }: { kind: ProjectPreviewKind }) {
  const header = HEADERS[kind]

  return (
    <div className={`pv pv-${kind}`} aria-hidden="true">
      <div className="pv-head">
        <span>{header.title}</span>
        <span className="pv-pill">{header.pill}</span>
      </div>
      <PreviewBody kind={kind} />
      <div className="pv-foot">
        {header.foot.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  )
}
