import DeliveryStatusCard from '../../components/DeliveryStatusCard.jsx'
import StatsCard from '../../components/StatsCard.jsx'

export default function DeliveryReports({ deliveries }) {
  const count = (s) => deliveries.filter((d) => d.status === s).length
  const finished = count('Delivered') + count('Failed')
  const rate = finished ? Math.round((count('Delivered') / finished) * 100) : 0
  return (
    <>
      <h1>Delivery report</h1>
      <div className="adm-stats">
        <StatsCard label="Total deliveries" value={deliveries.length} note="all statuses" />
        <StatsCard label="Success rate" value={`${rate}%`} note="of finished deliveries" />
        <StatsCard label="Failed" value={count('Failed')} note="need follow-up" />
      </div>
      <DeliveryStatusCard deliveries={deliveries} />
    </>
  )
}
