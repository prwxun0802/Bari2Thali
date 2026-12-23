import { Link } from 'react-router'
import { formatRs } from '../utils.js'
import StatusBadge from './StatusBadge.jsx'

export default function RecentOrders({ orders }) {
  const latest = [...orders].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
  return (
    <section className="adm-card">
      <div className="adm-card-head">
        <h2>Recent orders</h2>
        <Link to="/admin/orders">View all</Link>
      </div>
      <div className="adm-scroll">
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {latest.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.customer}</td>
                <td>{formatRs(o.amount)}</td>
                <td>
                  <StatusBadge status={o.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
