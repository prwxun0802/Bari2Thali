import BarChart from '../../components/BarChart.jsx'
import StatsCard from '../../components/StatsCard.jsx'
import { formatRs, monthlySales } from '../../utils.js'

export default function SalesReports({ orders }) {
  const sales = monthlySales(orders)
  const done = orders.filter((o) => o.status === 'Completed')
  const total = done.reduce((sum, o) => sum + o.amount, 0)
  return (
    <>
      <h1>Sales report</h1>
      <div className="adm-stats">
        <StatsCard label="Total sales" value={formatRs(total)} note="completed orders" />
        <StatsCard label="Completed orders" value={done.length} note="all time" />
        <StatsCard label="Average order" value={formatRs(done.length ? Math.round(total / done.length) : 0)} note="per completed order" />
      </div>
      <BarChart title="Sales by month" data={sales} format={formatRs} />
    </>
  )
}
