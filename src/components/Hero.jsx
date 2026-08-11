import { profile } from '../data/resume'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <p className="eyebrow">{profile.location}</p>
        <h1>{profile.name}</h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-tagline">{profile.tagline}</p>

        <div className="hero-actions">
          <a className="btn primary" href={`mailto:${profile.email}`}>
            Get in touch
          </a>
          <a
            className="btn"
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            Download resume
          </a>
          <a
            className="btn ghost"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
