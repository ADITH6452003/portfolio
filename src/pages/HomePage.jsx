import heroImg from '../assets/adith.jpeg'
import { ROLES, TECH_MARQUEE } from '../data/portfolioData'
import { useTypewriter } from '../hooks/useTypewriter'
import { AtomIcon, BotIcon, DownloadIcon, RadioIcon, ServerIcon, SparklesIcon } from '../components/Icons'

export default function HomePage({ onNavigate }) {
  const role = useTypewriter(ROLES)

  return (
    <>
      <section id="home" className="hero-section">
        <div className="hero-content">
          <p className="hero-greeting">
            <SparklesIcon size={16} />
            <span>Hello, I'm</span>
          </p>
          <h1 className="hero-name">ADITH V C</h1>
          <h2 className="hero-role">
            <span className="typewriter">{role}</span>
            <span className="cursor">|</span>
          </h2>
          <p className="hero-bio">
            I build real-world systems — from ML crop prediction models and IoT farm rovers
            to full-stack web platforms. I connect software with practical impact.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={() => onNavigate('Projects')}>
              View My Work
            </button>
            <button type="button" className="btn-outline" onClick={() => onNavigate('Contact')}>
              Get In Touch
            </button>
            <a
              href="/resume.pdf"
              download="Adith_VC_Resume.pdf"
              className="btn-outline btn-icon-inline"
            >
              <DownloadIcon size={16} />
              <span>Resume</span>
            </a>
          </div>
          <div className="hero-socials">
            {[
              { label: 'GitHub', href: 'https://github.com/ADITH6452003' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/adith-v-c-5ab4a1317/' },
              { label: 'Docker Hub', href: 'https://hub.docker.com/u/adithvc' },
              { label: 'LeetCode', href: 'https://leetcode.com/u/ADITH_52/' },
            ].map(({ label, href }) => (
              <a key={label} href={href} className="social-link" target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-frame">
            <img src={heroImg} alt="Adith V C" className="hero-photo" />
          </div>
          <div className="floating-badge badge1"><AtomIcon size={15} /><span>React</span></div>
          <div className="floating-badge badge2"><BotIcon size={15} /><span>ML</span></div>
          <div className="floating-badge badge3"><RadioIcon size={15} /><span>IoT</span></div>
          <div className="floating-badge badge4"><ServerIcon size={15} /><span>Node.js</span></div>
        </div>
      </section>

      <div className="marquee-section">
        <div className="marquee-track">
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((t, i) => (
            <span key={i} className="marquee-item">{t}</span>
          ))}
        </div>
      </div>
    </>
  )
}
