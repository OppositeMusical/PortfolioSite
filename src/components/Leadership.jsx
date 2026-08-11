import Section from './Section'
import { leadership } from '../data/resume'

export default function Leadership() {
  return (
    <Section id="leadership" eyebrow="04" title="Leadership">
      <div className="cards two-up">
        {leadership.map((l) => (
          <article className="card" key={l.organization}>
            <div className="item-head">
              <h3>{l.organization}</h3>
              <p className="meta">
                {l.role} · {l.period}
              </p>
            </div>
            <ul className="bullets">
              {l.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
