import React, { useState } from 'react';
import { useConsumer } from '../context/ConsumerContext';
import { Grid, Empty } from '../components/Shared';
import { CATEGORIES } from '../services/mockData';

export default function Browse() {
  const { products, page } = useConsumer();
  const blank = { q: '', category: '', min: '', max: '', inStock: false, sort: '' };
  const [f, setF] = useState({ ...blank, q: page.q ?? '', category: page.category ?? '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const list = products.filter((p) =>
    `${p.name} ${p.farmer} ${p.location}`.toLowerCase().includes(f.q.trim().toLowerCase()) &&
    (!f.category || p.categories.includes(f.category)) &&
    (f.min === '' || p.price >= Number(f.min)) &&
    (f.max === '' || p.price <= Number(f.max)) &&
    (!f.inStock || p.stock > 0));
  if (f.sort === 'low') list.sort((a, b) => a.price - b.price);
  if (f.sort === 'high') list.sort((a, b) => b.price - a.price);
  if (f.sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <h1>Browse products</h1>
      <div className="k2g-card k2g-row">
        <input aria-label="Search" placeholder="Name, farmer or location" value={f.q} onChange={set('q')} />
        <select aria-label="Category" value={f.category} onChange={set('category')}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input aria-label="Minimum price" type="number" min="0" placeholder="Min रु." value={f.min} onChange={set('min')} />
        <input aria-label="Maximum price" type="number" min="0" placeholder="Max रु." value={f.max} onChange={set('max')} />
        <select aria-label="Sort" value={f.sort} onChange={set('sort')}>
          <option value="">Sort by</option><option value="low">Lowest price</option>
          <option value="high">Highest price</option><option value="az">A to Z</option>
        </select>
        <label><input type="checkbox" checked={f.inStock} onChange={set('inStock')} /> In stock</label>
        <button className="k2g-btn k2g-ghost" onClick={() => setF(blank)}>Clear filters</button>
      </div>
      {list.length ? <Grid list={list} /> : <Empty text="No products match." action={() => setF(blank)} label="Clear filters" />}
    </>
  );
}
