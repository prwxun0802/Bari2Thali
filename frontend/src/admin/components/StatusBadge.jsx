export default function StatusBadge({ status }) {
  const tone = status.toLowerCase().replaceAll(' ', '-')
  return <span className={`adm-badge adm-badge-${tone}`}>{status}</span>
}
