import DeliveriesView from '../../components/DeliveriesView.jsx'

export default function InTransit({ deliveries }) {
  return <DeliveriesView title="In transit" deliveries={deliveries} status="In Transit" />
}
