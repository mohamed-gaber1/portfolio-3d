import { Suspense, lazy, useRef } from 'react'
import photoCard from '../assets/photo-card.jpg'
import { profile } from '../data/site'
import { useInView, usePrefersReducedMotion, useSceneSupport } from '../hooks/useEnv'
import { ArrowRight, GitHubIcon, LinkedInIcon } from './Icons'

const HeroScene = lazy(() => import('./HeroScene'))

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const inView = useInView(heroRef)
  const reducedMotion = usePrefersReducedMotion()
  const support = useSceneSupport()
  const showScene = (support === 'full' || support === 'compact') && !reducedMotion
  const compact = support === 'compact' || (typeof window !== 'undefined' && window.innerWidth < 768)
  /* no canvas (reduced motion, no WebGL, data saver): the photo is a plain card */
  const showStaticPhoto = !showScene && (reducedMotion || support === 'off')

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="hero-canvas" aria-hidden="true">
        {showScene ? (
          <Suspense fallback={<div className="hero-fallback" />}>
            <HeroScene animate={inView} compact={compact} />
          </Suspense>
        ) : (
          <div className="hero-fallback" />
        )}
      </div>
      <div className="hero-veil" aria-hidden="true" />

      {showStaticPhoto && (
        <div className="hero-photo" aria-hidden="true">
          <img src={photoCard} alt="" width={800} height={1000} />
        </div>
      )}

      <div className="shell hero-inner">
        <span className="hero-status" data-reveal>
          <span className="pulse" aria-hidden="true" />
          {profile.availability}
        </span>

        <h1 data-reveal style={{ '--delay': '60ms' } as React.CSSProperties}>
          {profile.name}
          <span className="dot">.</span>
        </h1>

        <p className="hero-role" data-reveal style={{ '--delay': '120ms' } as React.CSSProperties}>
          <span>{profile.role}</span>
          <span className="sep">/</span>
          <span className="lead-role">{profile.trackLead}</span>
          <span className="sep">/</span>
          <span>{profile.location}</span>
        </p>

        <p className="hero-lede" data-reveal style={{ '--delay': '180ms' } as React.CSSProperties}>
          {profile.lede}
        </p>

        <div className="hero-actions" data-reveal style={{ '--delay': '240ms' } as React.CSSProperties}>
          <a className="btn btn-primary" href="#projects">
            View projects
            <ArrowRight />
          </a>
          <a className="btn btn-ghost" href="#contact">
            Get in touch
          </a>
        </div>

        <div className="hero-foot" data-reveal style={{ '--delay': '300ms' } as React.CSSProperties}>
          <div className="hero-social">
            <a href={profile.links.github} target="_blank" rel="noreferrer noopener">
              <GitHubIcon /> GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer noopener">
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
          <span className="scroll-hint">
            Scroll <span className="rail" aria-hidden="true" />
          </span>
        </div>
      </div>
    </section>
  )
}
