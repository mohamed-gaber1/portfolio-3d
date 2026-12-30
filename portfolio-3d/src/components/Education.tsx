import { education } from '../data/site'
import SectionHead from './SectionHead'

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="shell">
        <SectionHead index="05" label="Education" title={<>Where the <em>fundamentals</em> come from</>} />

        <div className="edu-card" data-reveal>
          <div className="edu-main">
            <span className="edu-degree">{education.degree}</span>
            <span className="edu-school">
              <strong>{education.school}</strong> - {education.faculty}
            </span>
          </div>

          <div className="edu-side">
            <span className="edu-period">{education.period}</span>
            <span className="edu-status">{education.status}</span>
          </div>

          <div className="edu-coursework">
            <span className="label">Coursework</span>
            {education.coursework.map((course) => (
              <span className="chip" key={course}>
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
