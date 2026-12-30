import photoAvatar from '../assets/photo-avatar.jpg'
import { about, profile } from '../data/site'
import SectionHead from './SectionHead'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="shell">
        <SectionHead index="01" label="About" title={<>Backend first, <em>the rest when it counts</em></>} />

        <div className="about-grid">
          <div className="about-copy">
            {about.paragraphs.map((text, i) => (
              <p key={i} data-reveal style={{ '--delay': `${i * 60}ms` } as React.CSSProperties}>
                {text}
              </p>
            ))}
          </div>

          <div className="facts-card" data-reveal style={{ '--delay': '120ms' } as React.CSSProperties}>
            <div className="facts-id">
              <img className="facts-avatar" src={photoAvatar} alt="" width={200} height={200} />
              <span>
                <span className="facts-name">{profile.shortName}</span>
                <span className="facts-role">{profile.role}</span>
              </span>
            </div>
            <ul className="facts">
              {about.facts.map((fact) => (
                <li key={fact.label}>
                  <span className="k">{fact.label}</span>
                  <span className="v">{fact.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
