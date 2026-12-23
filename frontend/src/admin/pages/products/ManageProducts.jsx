import DataTable from '../../components/DataTable.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { formatRs } from '../../utils.js'

const columns = [
  { label: 'Product', key: 'name' },
  { label: 'Farmer', key: 'farmer' },
  { label: 'Category', key: 'category' },
  { label: 'Price', render: (p) => `${formatRs(p.price)} / ${p.unit}` },
  { label: 'Quantity', render: (p) => `${p.quantity} ${p.unit}` },
  { label: 'Availability', render: (p) => <StatusBadge status={p.quantity > 0 ? 'In Stock' : 'Out of Stock'} /> },
  { label: 'Approval', render: (p) => <StatusBadge status={p.approval} /> },
]

export default function ManageProducts({ products }) {
  return (
    <>
      <h1>Products</h1>
      <DataTable columns={columns} rows={products} searchKeys={['name', 'farmer']} filterKey="category" filterLabel="category" />
    </>
  )
}
