import Section from './Section'
import { experience } from '../data/resume'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="02" title="Experience">
      <ol className="timeline">
        {experience.map((job) => (
          <li className="timeline-item" key={`${job.company}-${job.role}`}>
            <div className="timeline-marker" aria-hidden="true" />
            <div className="timeline-body">
              <div className="item-head">
                <h3>
                  {job.role} <span className="at">·</span>{' '}
                  <span className="company">{job.company}</span>
                </h3>
                <p className="meta">
                  {job.period} — {job.location}
                </p>
              </div>
              <ul className="bullets">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
