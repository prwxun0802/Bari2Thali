import DataTable from './DataTable.jsx'
import StatusBadge from './StatusBadge.jsx'

const columns = [
  { label: 'Delivery ID', key: 'id' },
  { label: 'Order ID', key: 'orderId' },
  { label: 'Destination', key: 'destination' },
  { label: 'Dispatched', render: (d) => d.dispatched || 'Not yet' },
  { label: 'Expected', key: 'expected' },
  { label: 'Status', render: (d) => <StatusBadge status={d.status} /> },
]

export default function DeliveriesView({ title, deliveries, status }) {
  const rows = status ? deliveries.filter((d) => d.status === status) : deliveries
  return (
    <>
      <h1>{title}</h1>
      <DataTable
        key={title}
        columns={columns}
        rows={rows}
        searchKeys={['id', 'orderId', 'destination']}
        filterKey={status ? undefined : 'status'}
        filterLabel="status"
      />
    </>
  )
}
