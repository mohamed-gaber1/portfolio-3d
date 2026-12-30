import type { MouseEvent } from 'react'
import { projects } from '../data/site'
import SectionHead from './SectionHead'
import { ArrowUpRight, GitHubIcon } from './Icons'

function trackPointer(event: MouseEvent<HTMLElement>) {
  const el = event.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  el.style.setProperty('--my', `${event.clientY - rect.top}px`)
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="shell">
        <SectionHead
          index="03"
          label="Projects"
          title={<>Things I have <em>shipped</em></>}
          lede="Mostly APIs, a few full-stack builds. Newest first. Each one links to the source; the two with a live demo are deployed on Vercel."
        />

        <div className="projects">
          {projects.map((project, i) => (
            <article
              key={project.name}
              className={`card${project.featured ? ' featured' : ''}`}
              data-reveal
              onMouseMove={trackPointer}
              style={{ '--delay': `${(i % 3) * 70}ms` } as React.CSSProperties}
            >
              <div className="card-top">
                <span className="card-idx">{String(i + 1).padStart(2, '0')}</span>
                <span className="card-kind">{project.kind}</span>
              </div>

              {project.featured ? (
                <div className="featured-body">
                  <div className="featured-lead">
                    <h3>{project.name}</h3>
                    <div className="card-links">
                      <a href={project.repo} target="_blank" rel="noreferrer noopener">
                        <GitHubIcon size={13} /> Source <ArrowUpRight size={11} />
                      </a>
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer noopener">
                          Live demo <ArrowUpRight size={11} />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="featured-detail">
                    <p>{project.blurb}</p>
                    <ul className="chips">
                      {project.stack.map((tech) => (
                        <li className="chip" key={tech}>
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <>
                  <h3>{project.name}</h3>
                  <p>{project.blurb}</p>
                  <ul className="chips">
                    {project.stack.map((tech) => (
                      <li className="chip" key={tech}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="card-links">
                    <a href={project.repo} target="_blank" rel="noreferrer noopener">
                      <GitHubIcon size={13} /> Source <ArrowUpRight size={11} />
                    </a>
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer noopener">
                        Live demo <ArrowUpRight size={11} />
                      </a>
                    )}
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
