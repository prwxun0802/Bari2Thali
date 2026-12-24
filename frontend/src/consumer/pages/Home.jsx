import React, { useState } from 'react';
import { useConsumer, npr } from '../context/ConsumerContext';
import { Grid, Empty } from '../components/Shared';
import { CATEGORIES } from '../services/mockData';

export default function Home() {
  const { profile, products, orders, wishlist, notes, go } = useConsumer();
  const [q, setQ] = useState('');
  const latest = orders[0];
  return (
    <>
      <section className="k2g-banner">
        <h1>Namaste, {profile.name} 🙏</h1>
        <p>Fresh from the bari to your thali.</p>
        <form className="k2g-row" onSubmit={(e) => { e.preventDefault(); go('browse', { q }); }}>
          <input aria-label="Search products" placeholder="Search vegetables, fruits…" value={q} onChange={(e) => setQ(e.target.value)} />
          <button className="k2g-btn k2g-accent">Search</button>
        </form>
      </section>
      <div className="k2g-row">
        {CATEGORIES.map((c) => <button key={c} className="k2g-chip" onClick={() => go('browse', { category: c })}>{c}</button>)}
      </div>
      <div className="k2g-grid">
        <button className="k2g-card k2g-tile" onClick={() => go('orders')}><strong>{orders.length}</strong> Orders</button>
        <button className="k2g-card k2g-tile" onClick={() => go('wishlist')}><strong>{wishlist.length}</strong> Saved products</button>
        <button className="k2g-card k2g-tile" onClick={() => go('notifications')}><strong>{notes.filter((n) => !n.read).length}</strong> Unread alerts</button>
      </div>
      <h2>Latest order</h2>
      {latest
        ? <button className="k2g-card k2g-tile" onClick={() => go('order', { id: latest.id })}>{latest.id} · {latest.status} · {npr(latest.total)}</button>
        : <Empty text="No orders yet." action={() => go('browse')} label="Start shopping" />}
      <h2>Featured products</h2>
      <Grid list={products.slice(0, 4)} />
      <h2>Seasonal picks</h2>
      <Grid list={products.filter((p) => p.categories.includes('Seasonal'))} />
    </>
  );
}
