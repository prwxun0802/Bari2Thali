import StatusBadge from '../../components/StatusBadge.jsx'
import { useState } from 'react'
import { formatRs } from '../../utils.js'

export default function PendingApprovals({ products, onDecide }) {
  // Remember which items were waiting when the page opened, so the new status stays visible
  const [ids] = useState(() => products.filter((p) => p.approval === 'Pending').map((p) => p.id))
  const rows = products.filter((p) => ids.includes(p.id))

  return (
    <>
      <h1>Pending approvals</h1>
      {rows.length === 0 && <p className="adm-card">No products are waiting.</p>}
      {rows.map((p) => (
        <section className="adm-card adm-approval" key={p.id}>
          <div>
            <h2>{p.name}</h2>
            <p className="adm-muted">
              {p.farmer} · {p.category} · {formatRs(p.price)} / {p.unit} · {p.quantity} {p.unit}
            </p>
          </div>
          {p.approval === 'Pending' ? (
            <div className="adm-actions">
              <button type="button" className="adm-primary" onClick={() => onDecide(p.id, 'Approved')}>Approve</button>
              <button type="button" className="adm-danger" onClick={() => onDecide(p.id, 'Rejected')}>Reject</button>
            </div>
          ) : (
            <StatusBadge status={p.approval} />
          )}
        </section>
      ))}
    </>
  )
}
