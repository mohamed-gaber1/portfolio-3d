import { CONTACT_EMAIL, profile } from '../data/site'
import { ArrowRight, GitHubIcon, LinkedInIcon } from './Icons'

export default function Contact() {
  return (
    <>
      <section className="contact" id="contact">
        <div className="shell contact-inner">
          <span className="eyebrow" data-reveal>
            <span className="num">06</span> Contact
          </span>

          <h2 data-reveal style={{ '--delay': '60ms' } as React.CSSProperties}>
            Got a backend that needs building?
          </h2>

          <p data-reveal style={{ '--delay': '120ms' } as React.CSSProperties}>
            I&rsquo;m open to backend internships and junior roles, and glad to talk about APIs, Node.js or
            anything in between. The fastest way to reach me is email.
          </p>

          <div className="contact-actions" data-reveal style={{ '--delay': '180ms' } as React.CSSProperties}>
            <a className="btn btn-accent" href={`mailto:${CONTACT_EMAIL}`}>
              Email me
              <ArrowRight />
            </a>
            <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer noopener">
              <LinkedInIcon /> LinkedIn
            </a>
            <span className="contact-email">{CONTACT_EMAIL}</span>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="shell footer-inner">
          <span>
            &copy; {new Date().getFullYear()} {profile.name} - {profile.location}
          </span>
          <div className="footer-links">
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <a href={profile.links.github} target="_blank" rel="noreferrer noopener">
              <GitHubIcon size={12} /> GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer noopener">
              <LinkedInIcon size={12} /> LinkedIn
            </a>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  )
}
