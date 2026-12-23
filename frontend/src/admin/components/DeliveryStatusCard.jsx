import { countBy } from '../utils.js'
import BarChart from './BarChart.jsx'

export default function DeliveryStatusCard({ deliveries }) {
  const data = countBy(deliveries, 'status', ['Pending', 'In Transit', 'Delivered', 'Failed'])
  return <BarChart title="Delivery status" data={data} />
}
