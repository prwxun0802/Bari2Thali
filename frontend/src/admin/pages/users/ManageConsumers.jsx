import DataTable from '../../components/DataTable.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'

const columns = [
  { label: 'Name', key: 'name' },
  { label: 'Location', key: 'location' },
  { label: 'Phone', key: 'contact' },
  { label: 'Email', key: 'email' },
  { label: 'Orders', key: 'orders' },
  { label: 'Status', render: (c) => <StatusBadge status={c.status} /> },
]

export default function ManageConsumers({ consumers }) {
  return (
    <>
      <h1>Consumers</h1>
      <DataTable columns={columns} rows={consumers} searchKeys={['name', 'location', 'email', 'contact']} filterKey="status" filterLabel="status" />
    </>
  )
}
