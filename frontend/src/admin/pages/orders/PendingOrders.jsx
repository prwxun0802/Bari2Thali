import OrdersView from '../../components/OrdersView.jsx'

export default function PendingOrders({ orders }) {
  return <OrdersView title="Pending orders" orders={orders} status="Pending" />
}
