// SAMPLE DATA ONLY. Nothing here comes from a real database.
// All people, phone numbers and amounts are made up.

export const farmers = [
  { id: 'F-01', name: 'Ram Bahadur Thapa', location: 'Bhaktapur', contact: '98000-00001', joined: '2026-08-12', status: 'Active' },
  { id: 'F-02', name: 'Sita Kumari Shrestha', location: 'Kavrepalanchok', contact: '98000-00002', joined: '2026-09-03', status: 'Active' },
  { id: 'F-03', name: 'Hari Prasad Adhikari', location: 'Dhading', contact: '98000-00003', joined: '2026-09-28', status: 'Inactive' },
  { id: 'F-04', name: 'Maya Tamang', location: 'Nuwakot', contact: '98000-00004', joined: '2026-10-15', status: 'Active' },
  { id: 'F-05', name: 'Krishna Maharjan', location: 'Lalitpur', contact: '98000-00005', joined: '2026-11-07', status: 'Active' },
  { id: 'F-06', name: 'Laxmi Gurung', location: 'Chitwan', contact: '98000-00006', joined: '2026-12-01', status: 'Active' },
]

export const consumers = [
  { id: 'C-01', name: 'Anisha Karki', location: 'Kathmandu', contact: '98000-00101', email: 'anisha@example.com', orders: 3, status: 'Active' },
  { id: 'C-02', name: 'Bikash Rai', location: 'Lalitpur', contact: '98000-00102', email: 'bikash@example.com', orders: 2, status: 'Active' },
  { id: 'C-03', name: 'Sunita Joshi', location: 'Bhaktapur', contact: '98000-00103', email: 'sunita@example.com', orders: 2, status: 'Active' },
  { id: 'C-04', name: 'Deepak Shah', location: 'Kathmandu', contact: '98000-00104', email: 'deepak@example.com', orders: 2, status: 'Inactive' },
  { id: 'C-05', name: 'Pooja Basnet', location: 'Kirtipur', contact: '98000-00105', email: 'pooja@example.com', orders: 1, status: 'Active' },
]

export const products = [
  { id: 'P-01', name: 'Tomatoes', farmer: 'Ram Bahadur Thapa', category: 'Vegetables', price: 80, quantity: 120, unit: 'kg', approval: 'Approved' },
  { id: 'P-02', name: 'Potatoes', farmer: 'Sita Kumari Shrestha', category: 'Vegetables', price: 55, quantity: 300, unit: 'kg', approval: 'Approved' },
  { id: 'P-03', name: 'Basmati Rice', farmer: 'Laxmi Gurung', category: 'Grains', price: 160, quantity: 500, unit: 'kg', approval: 'Approved' },
  { id: 'P-04', name: 'Mandarin Oranges', farmer: 'Maya Tamang', category: 'Fruits', price: 140, quantity: 0, unit: 'kg', approval: 'Approved' },
  { id: 'P-05', name: 'Fresh Milk', farmer: 'Krishna Maharjan', category: 'Dairy', price: 110, quantity: 60, unit: 'litre', approval: 'Approved' },
  { id: 'P-06', name: 'Cauliflower', farmer: 'Ram Bahadur Thapa', category: 'Vegetables', price: 70, quantity: 90, unit: 'kg', approval: 'Pending' },
  { id: 'P-07', name: 'Wild Honey', farmer: 'Maya Tamang', category: 'Others', price: 900, quantity: 25, unit: 'kg', approval: 'Pending' },
  { id: 'P-08', name: 'Red Lentils', farmer: 'Laxmi Gurung', category: 'Grains', price: 190, quantity: 150, unit: 'kg', approval: 'Pending' },
]

export const orders = [
  { id: 'ORD-1001', customer: 'Anisha Karki', product: 'Tomatoes', quantity: '5 kg', amount: 400, status: 'Completed', date: '2026-10-05' },
  { id: 'ORD-1002', customer: 'Bikash Rai', product: 'Basmati Rice', quantity: '25 kg', amount: 4000, status: 'Completed', date: '2026-10-22' },
  { id: 'ORD-1003', customer: 'Sunita Joshi', product: 'Potatoes', quantity: '10 kg', amount: 550, status: 'Completed', date: '2026-11-09' },
  { id: 'ORD-1004', customer: 'Deepak Shah', product: 'Mandarin Oranges', quantity: '8 kg', amount: 1120, status: 'Completed', date: '2026-11-26' },
  { id: 'ORD-1005', customer: 'Anisha Karki', product: 'Fresh Milk', quantity: '6 litre', amount: 660, status: 'Completed', date: '2026-12-04' },
  { id: 'ORD-1006', customer: 'Pooja Basnet', product: 'Basmati Rice', quantity: '10 kg', amount: 1600, status: 'Processing', date: '2026-12-18' },
  { id: 'ORD-1007', customer: 'Bikash Rai', product: 'Tomatoes', quantity: '4 kg', amount: 320, status: 'Processing', date: '2026-12-20' },
  { id: 'ORD-1008', customer: 'Sunita Joshi', product: 'Fresh Milk', quantity: '3 litre', amount: 330, status: 'Processing', date: '2026-12-21' },
  { id: 'ORD-1009', customer: 'Deepak Shah', product: 'Potatoes', quantity: '15 kg', amount: 825, status: 'Pending', date: '2026-12-22' },
  { id: 'ORD-1010', customer: 'Anisha Karki', product: 'Basmati Rice', quantity: '5 kg', amount: 800, status: 'Pending', date: '2026-12-23' },
]

export const deliveries = [
  { id: 'DEL-501', orderId: 'ORD-1001', destination: 'Baneshwor, Kathmandu', status: 'Delivered', dispatched: '2026-10-06', expected: '2026-10-07' },
  { id: 'DEL-502', orderId: 'ORD-1002', destination: 'Jawalakhel, Lalitpur', status: 'Delivered', dispatched: '2026-10-23', expected: '2026-10-25' },
  { id: 'DEL-503', orderId: 'ORD-1003', destination: 'Suryabinayak, Bhaktapur', status: 'Delivered', dispatched: '2026-11-10', expected: '2026-11-11' },
  { id: 'DEL-504', orderId: 'ORD-1004', destination: 'Kalanki, Kathmandu', status: 'Failed', dispatched: '2026-11-27', expected: '2026-11-28' },
  { id: 'DEL-505', orderId: 'ORD-1005', destination: 'Baneshwor, Kathmandu', status: 'Delivered', dispatched: '2026-12-05', expected: '2026-12-05' },
  { id: 'DEL-506', orderId: 'ORD-1006', destination: 'Naya Bazar, Kirtipur', status: 'In Transit', dispatched: '2026-12-22', expected: '2026-12-24' },
  { id: 'DEL-507', orderId: 'ORD-1007', destination: 'Jawalakhel, Lalitpur', status: 'In Transit', dispatched: '2026-12-23', expected: '2026-12-24' },
  { id: 'DEL-508', orderId: 'ORD-1008', destination: 'Suryabinayak, Bhaktapur', status: 'Pending', dispatched: '', expected: '2026-12-25' },
  { id: 'DEL-509', orderId: 'ORD-1009', destination: 'Kalanki, Kathmandu', status: 'Pending', dispatched: '', expected: '2026-12-26' },
]
