import { EXPERIENCE } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'

function TimelineItem({ year, role, place, desc, color, idx }) {
  const [ref, visible] = useReveal(0.05)
  return (
    <div
      ref={ref}
      className={`timeline-item ${visible ? 'revealed' : ''} ${idx % 2 === 0 ? 'tl-left' : 'tl-right'}`}
      style={{ '--delay': `${idx * 120}ms`, '--tcolor': color }}
    >
      <div className="timeline-dot" />
      <div className="timeline-card">
        <span className="timeline-year">{year}</span>
        <h3>{role}</h3>
        <span className="timeline-place">{place}</span>
        <p>{desc}</p>
      </div>
    </div>
  )
}

export default function ExperiencePage() {
  return (
    <section id="experience" className="section page-section">
      <div className="section-header">
        <span className="section-label">My Journey</span>
        <h2 className="section-title">Experience &amp; <span className="gradient-text">Timeline</span></h2>
        <p className="section-sub">How I've grown as a developer</p>
      </div>
      <div className="timeline">
        <div className="timeline-line" />
        {EXPERIENCE.map((e, i) => (
          <TimelineItem key={e.year + e.role} {...e} idx={i} />
        ))}
      </div>
    </section>
  )
}
