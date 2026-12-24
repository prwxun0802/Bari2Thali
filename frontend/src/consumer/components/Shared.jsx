import React from 'react';
import { useConsumer, npr } from '../context/ConsumerContext';

export const Empty = ({ text, action, label }) => (
  <div className="k2g-card k2g-empty">
    <p>{text}</p>
    {action && <button className="k2g-btn" onClick={action}>{label}</button>}
  </div>
);

export function ProductImage({ product, large }) {
  return (
    <div className={`k2g-img ${large ? 'k2g-img-lg' : ''}`}>
      {product.image
        ? <img src={product.image} alt={product.name} />
        : <span role="img" aria-label={product.name}>{product.emoji}</span>}
    </div>
  );
}

export function ProductCard({ product }) {
  const { go, addToCart, toggleWish, wishlist, cart } = useConsumer();
  const saved = wishlist.includes(product.id);
  const full = (cart[product.id] ?? 0) >= product.stock;
  return (
    <article className="k2g-card">
      <ProductImage product={product} />
      <h3>{product.name}</h3>
      <p><strong>{npr(product.price)}</strong> / {product.unit}</p>
      <p className="k2g-muted">{product.farmer} · {product.location}</p>
      <p className="k2g-muted">{product.stock ? `${product.stock} ${product.unit} available` : 'Out of stock'}</p>
      <div className="k2g-row">
        <button className="k2g-btn" disabled={full} onClick={() => addToCart(product.id)}>Add to Cart</button>
        <button className="k2g-btn k2g-ghost" aria-label={`Wishlist ${product.name}`} aria-pressed={saved}
          onClick={() => toggleWish(product.id)}>{saved ? '♥' : '♡'}</button>
        <button className="k2g-btn k2g-ghost" onClick={() => go('product', { id: product.id })}>View</button>
      </div>
    </article>
  );
}

export const Grid = ({ list }) => (
  <div className="k2g-grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
);
