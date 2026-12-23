export const formatRs = (amount) => `Rs. ${amount.toLocaleString('en-IN')}`

// Adds up the amounts of completed orders, month by month
export function monthlySales(orders) {
  const totals = {}
  orders
    .filter((o) => o.status === 'Completed')
    .forEach((o) => {
      const month = new Date(o.date).toLocaleString('en-US', { month: 'short' })
      totals[month] = (totals[month] || 0) + o.amount
    })
  return Object.entries(totals).map(([label, value]) => ({ label, value }))
}

export const countBy = (rows, key, labels) =>
  labels.map((label) => ({ label, value: rows.filter((r) => r[key] === label).length }))
