export default function StatsCard({ label, value, note }) {
  return (
    <div className="adm-card adm-stat">
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{note}</span>
    </div>
  )
}
