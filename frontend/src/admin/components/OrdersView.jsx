import { formatRs } from '../utils.js'
import DataTable from './DataTable.jsx'
import StatusBadge from './StatusBadge.jsx'

const columns = [
  { label: 'Order ID', key: 'id' },
  { label: 'Customer', key: 'customer' },
  { label: 'Product', key: 'product' },
  { label: 'Quantity', key: 'quantity' },
  { label: 'Amount', render: (o) => formatRs(o.amount) },
  { label: 'Status', render: (o) => <StatusBadge status={o.status} /> },
]

// Shared by the four order pages. Pass a status to show only that kind.
export default function OrdersView({ title, orders, status }) {
  const rows = status ? orders.filter((o) => o.status === status) : orders
  return (
    <>
      <h1>{title}</h1>
      <DataTable
        key={title}
        columns={columns}
        rows={rows}
        searchKeys={['id', 'customer', 'product']}
        filterKey={status ? undefined : 'status'}
        filterLabel="status"
      />
    </>
  )
}
