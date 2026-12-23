import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import AdminNavbar from './components/AdminNavbar.jsx'
import AdminSidebar from './components/AdminSidebar.jsx'
import * as mock from './data/mockData.js'
import Dashboard from './pages/Dashboard.jsx'
import AllDeliveries from './pages/deliveries/AllDeliveries.jsx'
import Delivered from './pages/deliveries/Delivered.jsx'
import FailedDeliveries from './pages/deliveries/FailedDeliveries.jsx'
import InTransit from './pages/deliveries/InTransit.jsx'
import PendingDeliveries from './pages/deliveries/PendingDeliveries.jsx'
import AllOrders from './pages/orders/AllOrders.jsx'
import CompletedOrders from './pages/orders/CompletedOrders.jsx'
import PendingOrders from './pages/orders/PendingOrders.jsx'
import ProcessingOrders from './pages/orders/ProcessingOrders.jsx'
import ManageProducts from './pages/products/ManageProducts.jsx'
import PendingApprovals from './pages/products/PendingApprovals.jsx'
import DeliveryReports from './pages/reports/DeliveryReports.jsx'
import SalesReports from './pages/reports/SalesReports.jsx'
import AdminSettings from './pages/settings/AdminSettings.jsx'
import ManageConsumers from './pages/users/ManageConsumers.jsx'
import ManageFarmers from './pages/users/ManageFarmers.jsx'
import './styles/admin.css'

export default function AdminDashboard() {
  // State lives here so every page sees the same, up-to-date data
  const [farmers, setFarmers] = useState(mock.farmers)
  const [products, setProducts] = useState(mock.products)
  const [profile, setProfile] = useState({ name: 'Admin', email: 'admin@example.com', emailAlerts: true })
  const [menuOpen, setMenuOpen] = useState(false)
  const { consumers, orders, deliveries } = mock

  function toggleFarmer(id) {
    setFarmers((list) =>
      list.map((f) => (f.id === id ? { ...f, status: f.status === 'Active' ? 'Inactive' : 'Active' } : f)),
    )
  }

  function decideProduct(id, approval) {
    setProducts((list) => list.map((p) => (p.id === id ? { ...p, approval } : p)))
  }

  return (
    <div className="adm">
      <AdminSidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="adm-main">
        <AdminNavbar name={profile.name} onMenu={() => setMenuOpen(true)} />
        <main>
          <Routes>
            <Route index element={<Dashboard farmers={farmers} consumers={consumers} products={products} orders={orders} deliveries={deliveries} />} />
            <Route path="farmers" element={<ManageFarmers farmers={farmers} onToggle={toggleFarmer} />} />
            <Route path="consumers" element={<ManageConsumers consumers={consumers} />} />
            <Route path="products" element={<ManageProducts products={products} />} />
            <Route path="approvals" element={<PendingApprovals products={products} onDecide={decideProduct} />} />
            <Route path="orders" element={<AllOrders orders={orders} />} />
            <Route path="orders/pending" element={<PendingOrders orders={orders} />} />
            <Route path="orders/processing" element={<ProcessingOrders orders={orders} />} />
            <Route path="orders/completed" element={<CompletedOrders orders={orders} />} />
            <Route path="deliveries" element={<AllDeliveries deliveries={deliveries} />} />
            <Route path="deliveries/pending" element={<PendingDeliveries deliveries={deliveries} />} />
            <Route path="deliveries/in-transit" element={<InTransit deliveries={deliveries} />} />
            <Route path="deliveries/delivered" element={<Delivered deliveries={deliveries} />} />
            <Route path="deliveries/failed" element={<FailedDeliveries deliveries={deliveries} />} />
            <Route path="reports/sales" element={<SalesReports orders={orders} />} />
            <Route path="reports/delivery" element={<DeliveryReports deliveries={deliveries} />} />
            <Route path="settings" element={<AdminSettings profile={profile} onSave={setProfile} />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
