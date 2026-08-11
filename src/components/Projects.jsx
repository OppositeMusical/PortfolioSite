import Section from './Section'
import { projects } from '../data/resume'

export default function Projects() {
  return (
    <Section id="projects" eyebrow="03" title="Projects">
      <div className="cards">
        {projects.map((p) => (
          <article className="card" key={p.name}>
            <div className="item-head">
              <h3>{p.name}</h3>
              <p className="meta">
                {p.role} · {p.period} — {p.location}
              </p>
            </div>

            <ul className="tags">
              {p.stack.map((s) => (
                <li className="tag" key={s}>
                  {s}
                </li>
              ))}
            </ul>

            <ul className="bullets">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
