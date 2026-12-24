import React, { useState } from 'react';
import { useConsumer, npr } from '../context/ConsumerContext';
import { Empty } from '../components/Shared';
import AddressForm, { formatAddress } from '../components/AddressForm';

const Totals = ({ subtotal, delivery }) => (
  <><p>Subtotal: {npr(subtotal)}</p><p>Delivery (demo): {npr(delivery)}</p><h2>Total: {npr(subtotal + delivery)}</h2></>
);

export function Cart() {
  const { items, subtotal, delivery, setQty, go } = useConsumer();
  if (!items.length) return <Empty text="Your cart is empty." action={() => go('browse')} label="Continue shopping" />;
  return (
    <>
      <h1>Shopping cart</h1>
      {items.map(({ product: p, qty }) => (
        <div key={p.id} className="k2g-card k2g-row k2g-between">
          <span>{p.emoji} <strong>{p.name}</strong> · {npr(p.price)}/{p.unit}</span>
          <span className="k2g-row">
            <button className="k2g-btn k2g-ghost" aria-label={`Decrease ${p.name}`} disabled={qty <= 1} onClick={() => setQty(p.id, qty - 1)}>−</button>
            <span>{qty}</span>
            <button className="k2g-btn k2g-ghost" aria-label={`Increase ${p.name}`} disabled={qty >= p.stock} onClick={() => setQty(p.id, qty + 1)}>+</button>
            <button className="k2g-btn k2g-ghost" onClick={() => setQty(p.id, 0)}>Remove</button>
          </span>
        </div>
      ))}
      <div className="k2g-card">
        <Totals subtotal={subtotal} delivery={delivery} />
        <div className="k2g-row">
          <button className="k2g-btn k2g-ghost" onClick={() => go('browse')}>Continue shopping</button>
          <button className="k2g-btn" onClick={() => go('checkout')}>Proceed to checkout</button>
        </div>
      </div>
    </>
  );
}

export function Checkout() {
  const { items, subtotal, delivery, addresses, setAddresses, placeOrder, profile, go } = useConsumer();
  const [chosen, setChosen] = useState(addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id ?? '');
  const [adding, setAdding] = useState(!addresses.length);
  const [payment, setPayment] = useState('Cash on Delivery');
  const [error, setError] = useState('');
  if (!items.length) return <Empty text="Nothing to check out." action={() => go('browse')} label="Browse products" />;

  const save = (a) => {
    const id = `a${Date.now()}`;
    setAddresses((list) => [...list, { ...a, id, isDefault: !list.length }]);
    setChosen(id); setAdding(false); setError('');
  };
  const confirm = () => {
    const address = addresses.find((a) => a.id === chosen);
    if (!address) return setError('Please save and select a delivery address.');
    placeOrder(formatAddress(address), payment);
  };
  return (
    <>
      <h1>Checkout</h1>
      <p className="k2g-note">Demo checkout: no order is sent to a farmer and no money is charged.</p>
      <div className="k2g-card">{profile.name} {profile.email && `· ${profile.email}`}</div>
      <h2>Delivery address</h2>
      {addresses.map((a) => (
        <label key={a.id} className="k2g-card k2g-row">
          <input type="radio" name="address" checked={chosen === a.id} onChange={() => setChosen(a.id)} /> {formatAddress(a)}
        </label>
      ))}
      {adding
        ? <AddressForm initial={{ name: profile.name, phone: profile.phone }} onSave={save} onCancel={addresses.length ? () => setAdding(false) : null} />
        : <button className="k2g-btn k2g-ghost" onClick={() => setAdding(true)}>Add new address</button>}
      <h2>Order summary</h2>
      <div className="k2g-card">
        {items.map((i) => <p key={i.product.id}>{i.product.name} × {i.qty} {i.product.unit} = {npr(i.qty * i.product.price)}</p>)}
        <Totals subtotal={subtotal} delivery={delivery} />
        <label>Payment method{' '}
          <select value={payment} onChange={(e) => setPayment(e.target.value)}>
            <option>Cash on Delivery</option>
          </select>
        </label>
        <p className="k2g-muted">eSewa and Khalti are not integrated yet.</p>
        {error && <p className="k2g-error" role="alert">{error}</p>}
        <button className="k2g-btn" onClick={confirm}>Place demo order</button>
      </div>
    </>
  );
}
