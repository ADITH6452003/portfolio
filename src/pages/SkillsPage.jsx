import { SKILLS, TECH_MARQUEE } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'
import { SkillIcon } from '../components/Icons'

function SkillBar({ name, level, icon, delay }) {
  const [ref, visible] = useReveal(0.05)
  return (
    <div ref={ref} className={`skill-item ${visible ? 'revealed' : ''}`} style={{ '--delay': `${delay}ms` }}>
      <div className="skill-header">
        <span className="skill-label"><SkillIcon name={icon} size={16} /><span>{name}</span></span>
        <span>{level}%</span>
      </div>
      <div className="skill-track">
        <div className="skill-fill" style={{ '--level': `${level}%`, '--bar-delay': `${delay + 200}ms` }} />
      </div>
    </div>
  )
}

export default function SkillsPage() {
  const [techRef, techVisible] = useReveal(0.05)

  return (
    <section id="skills" className="section page-section">
      <div className="section-header">
        <span className="section-label">What I Know</span>
        <h2 className="section-title">My <span className="gradient-text">Skills</span></h2>
        <p className="section-sub">Technologies I work with across ML, IoT, Cloud, and Full-Stack development</p>
      </div>
      <div ref={techRef} className={`tech-pills ${techVisible ? 'revealed' : ''}`}>
        {TECH_MARQUEE.map((t, i) => (
          <span key={t} className="tech-pill" style={{ '--pill-delay': `${i * 45}ms` }}>{t}</span>
        ))}
      </div>
      <div className="skills-grid">
        {SKILLS.map((s, i) => <SkillBar key={s.name} {...s} delay={i * 75} />)}
      </div>
    </section>
  )
}
