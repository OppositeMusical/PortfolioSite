import Section from './Section'
import { profile } from '../data/resume'

export default function Contact() {
  return (
    <Section id="contact" eyebrow="05" title="Contact">
      <div className="contact">
        <p className="contact-lead">
          Open to software engineering and AI roles. The fastest way to reach me
          is email.
        </p>
        <ul className="contact-list">
          <li>
            <span className="contact-label">Email</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <span className="contact-label">Phone</span>
            <a href={`tel:${profile.phone.replace(/-/g, '')}`}>{profile.phone}</a>
          </li>
          <li>
            <span className="contact-label">GitHub</span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              {profile.githubLabel}
            </a>
          </li>
          <li>
            <span className="contact-label">Resume</span>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Download PDF
            </a>
          </li>
        </ul>
      </div>
    </Section>
  )
}
