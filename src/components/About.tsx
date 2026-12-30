import { about } from '../data/site'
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

          <ul className="facts" data-reveal style={{ '--delay': '120ms' } as React.CSSProperties}>
            {about.facts.map((fact) => (
              <li key={fact.label}>
                <span className="k">{fact.label}</span>
                <span className="v">{fact.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
