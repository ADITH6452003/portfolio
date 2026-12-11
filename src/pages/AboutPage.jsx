import { useReveal } from '../hooks/useReveal'
import { SettingsIcon, SproutIcon, ZapIcon } from '../components/Icons'

export default function AboutPage() {
  const [aboutRef, aboutVisible] = useReveal(0.05)

  return (
    <section id="about" className="section page-section">
      <div ref={aboutRef} className={`about-grid ${aboutVisible ? 'revealed' : ''}`}>
        <div className="about-text">
          <span className="section-label">About Me</span>
          <h2 className="section-title">
            Building AI + IoT systems for <span className="gradient-text">real-world automation</span>
          </h2>

          <div className="about-text-content">
            <p className="about-lead-in">
              I design end-to-end systems that bridge machine learning, embedded hardware, and scalable web technologies to solve physical-world problems.
            </p>

            <div className="about-focal-points">
              <div className="about-point">
                <div className="about-point-icon"><SproutIcon size={20} /></div>
                <div className="about-point-text">
                  <strong>Practical Automation</strong>
                  This ranges from developing a solar-powered farm rover using ESP32 for irrigation monitoring, to engineering supervised learning models (like XGBoost and Random Forest) trained on localized agricultural data for precision decision support.
                </div>
              </div>

              <div className="about-point">
                <div className="about-point-icon"><SettingsIcon size={20} /></div>
                <div className="about-point-text">
                  <strong>Full-Stack Integration</strong>
                  I operate across the entire stack. I am just as comfortable writing efficient C/C++ for low-level hardware integration and algorithmic logic as I am building clean, scalable web applications using React and Node.js in a Linux (Pop!_OS/Ubuntu) environment. My approach emphasizes reliability and system-level thinking rather than isolated features.
                </div>
              </div>

              <div className="about-point">
                <div className="about-point-icon"><ZapIcon size={20} /></div>
                <div className="about-point-text">
                  <strong>Real-World Reliability</strong>
                  Whether I am architecting a long-term deployment or collaborating to ship a working prototype within a 24-hour hackathon constraint, I prioritize solutions that function in real environments—optimizing for power limitations, sensor accuracy, and strict deployment conditions.
                </div>
              </div>
            </div>
          </div>

          <div className="stats">
            {[
              ['10+', 'Systems & Projects Built'],
              ['4-Person', 'Development Team Lead'],
              ['24-Hr', 'Hackathon Prototypes Shipped'],
              ['1', 'Flagship Automation System'],
            ].map(([n, l]) => (
              <div key={l} className="stat">
                <strong>{n}</strong>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-card">
          <div className="code-block">
            <div className="code-dots"><span /><span /><span /></div>
            <pre>{`const developer = {
  name: "Adith V C",
  role: "ML | IoT | Full-Stack Engineer",
  coreFocus: [
    "Predictive Modeling & ML",
    "Embedded Systems (ESP32)",
    "Algorithm Optimization (C/C++)"
  ],
  keyProjects: [
    "Solar Farm Automation Rover",
    "Regional Crop Prediction Model",
    "Rural Telemedicine Architecture"
  ],
  approach: "Build → Test → Optimize",
  environment: "Pop!_OS | Node.js | React",
  strength: "Real-world problem solving under constraints",
  availableForHire: true
}`}</pre>
          </div>
        </div>
      </div>
    </section>
  )
}
