import DeliveriesView from '../../components/DeliveriesView.jsx'

export default function FailedDeliveries({ deliveries }) {
  return <DeliveriesView title="Failed deliveries" deliveries={deliveries} status="Failed" />
}
