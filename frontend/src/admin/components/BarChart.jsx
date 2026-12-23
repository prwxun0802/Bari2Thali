// A simple bar chart made with plain CSS, so no chart library is needed.
export default function BarChart({ title, data, format = (v) => v }) {
  const max = Math.max(1, ...data.map((d) => d.value))
  return (
    <section className="adm-card">
      <h2>{title}</h2>
      {data.map((d) => (
        <div className="adm-bar-row" key={d.label}>
          <span>{d.label}</span>
          <div className="adm-bar-track">
            <div className="adm-bar" style={{ width: `${(d.value / max) * 100}%` }} />
          </div>
          <strong>{format(d.value)}</strong>
        </div>
      ))}
    </section>
  )
}
