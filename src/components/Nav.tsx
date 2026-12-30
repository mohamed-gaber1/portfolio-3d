import { useEffect, useState } from 'react'
import { nav, profile } from '../data/site'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="shell nav-inner">
        <a className="brand" href="#top" aria-label={`${profile.name} - back to top`}>
          <span className="mark" aria-hidden="true" />
          {profile.shortName}
        </a>

        <nav className="nav-links" aria-label="Sections">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#contact">
          Get in touch
        </a>
      </div>
    </header>
  )
}
