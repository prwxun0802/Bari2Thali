import DeliveriesView from '../../components/DeliveriesView.jsx'

export default function PendingDeliveries({ deliveries }) {
  return <DeliveriesView title="Pending deliveries" deliveries={deliveries} status="Pending" />
}
