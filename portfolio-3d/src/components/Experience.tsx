import { experience } from '../data/site'
import SectionHead from './SectionHead'

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="shell">
        <SectionHead
          index="04"
          label="Experience"
          title={<>I lead the Node.js backend <em>track</em></>}
          lede="ZAG ENG Family runs student-led tracks in a real engineering format. I own the backend one, with co-leads."
        />

        {experience.map((job) => (
          <article className="exp-card" key={job.role} data-reveal>
            <div className="exp-aside">
              <span className="exp-status">{job.status}</span>
              <h3 className="exp-role">{job.role}</h3>
              <span className="exp-org">{job.org}</span>
              <span className="exp-meta">{job.place}</span>
              <span className="exp-meta">{job.period}</span>
            </div>

            <div className="exp-body">
              <ul className="exp-list">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <ul className="chips">
                {job.stack.map((item) => (
                  <li className="chip" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
