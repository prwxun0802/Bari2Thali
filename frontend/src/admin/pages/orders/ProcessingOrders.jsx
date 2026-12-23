import OrdersView from '../../components/OrdersView.jsx'

export default function ProcessingOrders({ orders }) {
  return <OrdersView title="Processing orders" orders={orders} status="Processing" />
}
