import React from 'react';
import { ConsumerProvider, useConsumer } from './context/ConsumerContext';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Product from './pages/Product';
import { Cart, Checkout } from './pages/Cart';
import { Orders, OrderDetails } from './pages/Orders';
import { Wishlist, Profile, Notifications, Settings } from './pages/Account';
import './styles/consumer.css';

const PAGES = { home: Home, browse: Browse, product: Product, cart: Cart, checkout: Checkout, orders: Orders,
  order: OrderDetails, wishlist: Wishlist, profile: Profile, notifications: Notifications, settings: Settings };
const NAV = [['home', '🏠', 'Home'], ['browse', '🥕', 'Shop'], ['cart', '🛒', 'Cart'], ['orders', '📦', 'Orders'],
  ['wishlist', '♡', 'Wishlist'], ['notifications', '🔔', 'Alerts'], ['profile', '👤', 'Profile'], ['settings', '⚙️', 'Settings']];

function Layout() {
  const { page, go, status, load, items, notes, toast } = useConsumer();
  const Page = PAGES[page.name] ?? Home;
  const counts = { cart: items.length, notifications: notes.filter((n) => !n.read).length };
  return (
    <div className="k2g">
      <nav className="k2g-nav" aria-label="Customer">
        <a href="/" className="k2g-brand" style={{ color: "inherit", textDecoration: "none" }}>🌱 Bari2Thali</a>
        {NAV.map(([name, icon, label]) => (
          <button key={name} aria-current={page.name === name ? 'page' : undefined} onClick={() => go(name)}>
            <span aria-hidden="true">{icon}</span> {label}{counts[name] ? <b>{counts[name]}</b> : null}
          </button>
        ))}
      </nav>
      <main className="k2g-main">
        <p className="k2g-note">Sample data: products and farmers shown here are not real.</p>
        {status === 'loading' && <p>Loading…</p>}
        {status === 'error' && <div className="k2g-card"><p>Could not load data.</p><button className="k2g-btn" onClick={load}>Retry</button></div>}
        {status === 'ready' && <Page key={JSON.stringify(page)} />}
        {toast && <div className="k2g-toast" role="status">{toast}</div>}
      </main>
    </div>
  );
}

// user: { id, name, email, phone } from your auth. onLogout: your existing logout function.
export default function ConsumerDashboard({ user, onLogout }) {
  return (
    <ConsumerProvider key={user?.id ?? 'guest'} user={user} onLogout={onLogout}>
      <Layout />
    </ConsumerProvider>
  );
}
