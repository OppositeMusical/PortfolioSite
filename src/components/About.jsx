import Section from './Section'
import { education, skills } from '../data/resume'

export default function About() {
  return (
    <Section id="about" eyebrow="01" title="About">
      <div className="about-grid">
        <div className="about-copy">
          <p>
            I&apos;m a Computer Science graduate from Delaware State University who
            builds practical software around AI. My work spans Retrieval-Augmented
            Generation pipelines for education and research, desktop applications
            packaged with Electron, and internal tools that real businesses run on
            every day.
          </p>
          <p>
            Most recently I&apos;ve been freelancing — designing a secure order and
            inventory system for a local bakery — after two years of AI research
            with NASA&apos;s Delaware Space Grant Consortium and Delaware State
            University&apos;s Ag/Bio program.
          </p>

          <div className="education">
            <h3>Education</h3>
            {education.map((e) => (
              <div className="edu-item" key={e.school}>
                <p className="edu-school">{e.school}</p>
                <p className="edu-degree">{e.degree}</p>
                <p className="meta">{e.location}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="skills">
          <h3>Technical Skills</h3>
          {skills.map((group) => (
            <div className="skill-group" key={group.category}>
              <p className="skill-label">{group.category}</p>
              <ul className="tags">
                {group.items.map((item) => (
                  <li className="tag" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
