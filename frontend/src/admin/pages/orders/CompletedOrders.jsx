import OrdersView from '../../components/OrdersView.jsx'

export default function CompletedOrders({ orders }) {
  return <OrdersView title="Completed orders" orders={orders} status="Completed" />
}
