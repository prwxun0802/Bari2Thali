import React, { useState } from 'react';
import { useConsumer, npr } from '../context/ConsumerContext';
import { Empty } from '../components/Shared';

const STATUSES = ['All', 'Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
const STEPS = [['Pending', 'Order Placed'], ['Confirmed', 'Order Confirmed'], ['Processing', 'Preparing Your Order'], ['Shipped', 'Out for Delivery'], ['Delivered', 'Delivered']];
const Badge = ({ s }) => <span className={`k2g-badge k2g-${s.toLowerCase()}`}>{s}</span>;

export function Orders() {
  const { orders, go } = useConsumer();
  const [filter, setFilter] = useState('All');
  const list = orders.filter((o) => filter === 'All' || o.status === filter);
  return (
    <>
      <h1>My orders</h1>
      <div className="k2g-row">
        {STATUSES.map((s) => <button key={s} className="k2g-chip" aria-pressed={filter === s} onClick={() => setFilter(s)}>{s}</button>)}
      </div>
      {!list.length && <Empty text="No orders here." action={() => go('browse')} label="Browse products" />}
      {list.map((o) => (
        <div key={o.id} className="k2g-card">
          <p><strong>{o.id}</strong> <Badge s={o.status} /> <Badge s={o.paymentStatus} /></p>
          <p>{new Date(o.date).toLocaleDateString()} · {o.items.map((i) => i.name).join(', ')} · {npr(o.total)}</p>
          <p className="k2g-muted">{o.address}</p>
          <button className="k2g-btn" onClick={() => go('order', { id: o.id })}>View details and track</button>
        </div>
      ))}
    </>
  );
}

export function OrderDetails() {
  const { orders, setOrders, page, go } = useConsumer();
  const o = orders.find((x) => x.id === page.id);
  if (!o) return <Empty text="Order not found." action={() => go('orders')} label="My orders" />;
  const current = STEPS.findIndex(([s]) => s === o.status);
  const cancel = () => setOrders((list) => list.map((x) => (x.id === o.id ? { ...x, status: 'Cancelled' } : x)));
  return (
    <>
      {page.placed && <p className="k2g-success" role="status">Demo order placed.</p>}
      <h1>Order {o.id}</h1>
      <p><Badge s={o.status} /> Payment: {o.payment} ({o.paymentStatus})</p>
      <div className="k2g-card">
        <p className="k2g-note">Simulated tracking. There is no live delivery data yet.</p>
        {o.status === 'Cancelled'
          ? <p>This order was cancelled.</p>
          : <ol className="k2g-steps">{STEPS.map(([s, label], i) => <li key={s} className={i <= current ? 'done' : ''}>{label}</li>)}</ol>}
      </div>
      <div className="k2g-card">
        {o.items.map((i) => <p key={i.id}>{i.name} × {i.qty} {i.unit} · {npr(i.qty * i.price)}</p>)}
        <h3>Total (with delivery): {npr(o.total)}</h3>
        <p>Deliver to: {o.address}</p>
      </div>
      {o.status === 'Pending' && <button className="k2g-btn k2g-ghost" onClick={cancel}>Cancel demo order</button>}
    </>
  );
}
