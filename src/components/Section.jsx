export default function Section({ id, title, eyebrow, children }) {
  return (
    <section id={id} className="section">
      <div className="section-head">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  )
}
