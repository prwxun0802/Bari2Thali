import DeliveriesView from '../../components/DeliveriesView.jsx'

export default function Delivered({ deliveries }) {
  return <DeliveriesView title="Delivered orders" deliveries={deliveries} status="Delivered" />
}
