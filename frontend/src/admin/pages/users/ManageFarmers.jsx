import { useState } from 'react'
import DataTable from '../../components/DataTable.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'

export default function ManageFarmers({ farmers, onToggle }) {
  const [selectedId, setSelectedId] = useState(null)
  const selected = farmers.find((f) => f.id === selectedId)

  const columns = [
    { label: 'Name', key: 'name' },
    { label: 'Location', key: 'location' },
    { label: 'Contact', key: 'contact' },
    { label: 'Registered', key: 'joined' },
    { label: 'Status', render: (f) => <StatusBadge status={f.status} /> },
    {
      label: 'Actions',
      render: (f) => (
        <div className="adm-actions">
          <button type="button" onClick={() => setSelectedId(f.id)}>View</button>
          <button type="button" onClick={() => onToggle(f.id)}>
            {f.status === 'Active' ? 'Deactivate' : 'Activate'}
          </button>
        </div>
      ),
    },
  ]

  return (
    <>
      <h1>Farmers</h1>
      {selected && (
        <section className="adm-card">
          <div className="adm-card-head">
            <h2>{selected.name}</h2>
            <button type="button" onClick={() => setSelectedId(null)}>Close</button>
          </div>
          <p>
            {selected.id} · {selected.location} · {selected.contact} · joined {selected.joined} · {selected.status}
          </p>
        </section>
      )}
      <DataTable columns={columns} rows={farmers} searchKeys={['name', 'location', 'contact']} filterKey="status" filterLabel="status" />
    </>
  )
}
