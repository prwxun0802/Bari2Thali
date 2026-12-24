import React, { useState } from 'react';
import { useConsumer, npr } from '../context/ConsumerContext';
import { Grid, Empty, ProductImage } from '../components/Shared';

export default function Product() {
  const { page, find, products, cart, addToCart, toggleWish, wishlist, go } = useConsumer();
  const [qty, setQty] = useState(1);
  const p = find(page.id);
  if (!p) return <Empty text="Product not found." action={() => go('browse')} label="Back to products" />;
  const left = p.stock - (cart[p.id] ?? 0);
  const related = products.filter((x) => x.id !== p.id && x.categories.some((c) => p.categories.includes(c))).slice(0, 4);
  return (
    <>
      <div className="k2g-card k2g-split">
        <ProductImage product={p} large />
        <div>
          <h1>{p.name}</h1>
          <h2>{npr(p.price)} / {p.unit}</h2>
          <p>{p.description}</p>
          <p>Farmer: {p.farmer}<br />Location: {p.location}<br />
            {p.stock ? `${p.stock} ${p.unit} available` : 'Out of stock'}</p>
          <div className="k2g-row">
            <input aria-label="Quantity" type="number" min="1" max={Math.max(left, 1)} value={qty}
              onChange={(e) => setQty(e.target.value)}
              onBlur={() => setQty(Math.min(Math.max(1, Math.floor(qty) || 1), Math.max(left, 1)))} />
            <button className="k2g-btn" disabled={left <= 0}
              onClick={() => { addToCart(p.id, Math.max(1, Math.floor(qty) || 1)); setQty(1); }}>Add to Cart</button>
            <button className="k2g-btn k2g-ghost" onClick={() => toggleWish(p.id)}>
              {wishlist.includes(p.id) ? '♥ Saved' : '♡ Save'}</button>
          </div>
        </div>
      </div>
      {related.length > 0 && <><h2>Related products</h2><Grid list={related} /></>}
    </>
  );
}
