import OrdersView from '../../components/OrdersView.jsx'

export default function AllOrders({ orders }) {
  return <OrdersView title="All orders" orders={orders} />
}
