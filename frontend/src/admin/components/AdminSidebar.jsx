import { Link, NavLink } from 'react-router'

const menu = [
  { title: 'Overview', links: [['/admin', 'Dashboard']] },
  { title: 'Users', links: [['/admin/farmers', 'Farmers'], ['/admin/consumers', 'Consumers']] },
  { title: 'Products', links: [['/admin/products', 'All products'], ['/admin/approvals', 'Pending approvals']] },
  {
    title: 'Orders',
    links: [
      ['/admin/orders', 'All orders'],
      ['/admin/orders/pending', 'Pending'],
      ['/admin/orders/processing', 'Processing'],
      ['/admin/orders/completed', 'Completed'],
    ],
  },
  {
    title: 'Deliveries',
    links: [
      ['/admin/deliveries', 'All deliveries'],
      ['/admin/deliveries/pending', 'Pending'],
      ['/admin/deliveries/in-transit', 'In transit'],
      ['/admin/deliveries/delivered', 'Delivered'],
      ['/admin/deliveries/failed', 'Failed'],
    ],
  },
  { title: 'Reports', links: [['/admin/reports/sales', 'Sales'], ['/admin/reports/delivery', 'Delivery']] },
  { title: 'Account', links: [['/admin/settings', 'Settings']] },
]

export default function AdminSidebar({ open, onClose }) {
  return (
    <>
      <aside className={`adm-sidebar ${open ? 'is-open' : ''}`}>
        <Link to="/" className="adm-brand" style={{ color: "#fff" }}>Bari2Thali</Link>
        <nav>
          {menu.map((group) => (
            <div key={group.title}>
              <p>{group.title}</p>
              {group.links.map(([to, label]) => (
                <NavLink key={to} to={to} end onClick={onClose}>
                  {label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      {open && <button type="button" className="adm-backdrop" aria-label="Close menu" onClick={onClose} />}
    </>
  )
}
