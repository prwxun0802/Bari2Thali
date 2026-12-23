import BarChart from '../components/BarChart.jsx'
import DeliveryStatusCard from '../components/DeliveryStatusCard.jsx'
import RecentOrders from '../components/RecentOrders.jsx'
import StatsCard from '../components/StatsCard.jsx'
import { formatRs, monthlySales } from '../utils.js'

export default function Dashboard({ farmers, consumers, products, orders, deliveries }) {
  const sales = monthlySales(orders)
  const revenue = sales.reduce((sum, m) => sum + m.value, 0)
  const listed = products.filter((p) => p.approval === 'Approved').length
  const pending = products.filter((p) => p.approval === 'Pending').length

  return (
    <>
      <h1>Dashboard</h1>
      <div className="adm-stats">
        <StatsCard label="Farmers" value={farmers.length} note="registered" />
        <StatsCard label="Consumers" value={consumers.length} note="registered" />
        <StatsCard label="Products" value={listed} note="approved and listed" />
        <StatsCard label="Orders" value={orders.length} note="all time" />
        <StatsCard label="Pending approvals" value={pending} note="waiting for you" />
        <StatsCard label="Revenue" value={formatRs(revenue)} note="completed orders" />
      </div>
      <div className="adm-grid">
        <BarChart title="Revenue overview" data={sales} format={formatRs} />
        <DeliveryStatusCard deliveries={deliveries} />
      </div>
      <RecentOrders orders={orders} />
    </>
  )
}
