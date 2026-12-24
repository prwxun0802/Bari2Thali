import React, { createContext, useContext, useEffect, useState } from 'react';
import { getProducts, getNotifications, DELIVERY_FEE } from '../services/consumerService';

const Ctx = createContext(null);
export const useConsumer = () => useContext(Ctx);
export const npr = (n) => `रु. ${n.toLocaleString('en-IN')}`;

// useState that is saved in the browser
function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
  }, [key, value]);
  return [value, setValue];
}

export function ConsumerProvider({ user, onLogout, children }) {
  const uid = user?.id ?? 'guest';
  const key = (k) => `k2g:${uid}:${k}`;
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [cart, setCart] = useStored(key('cart'), {});           // { productId: qty }
  const [wishlist, setWishlist] = useStored(key('wishlist'), []);
  const [orders, setOrders] = useStored(key('orders'), []);
  const [addresses, setAddresses] = useStored(key('addresses'), []);
  const [profile, setProfile] = useStored(key('profile'), {
    name: user?.name ?? 'Customer', email: user?.email ?? '', phone: user?.phone ?? '',
  });
  const [notes, setNotes] = useStored(key('notes'), null);
  const [prefs, setPrefs] = useStored(key('prefs'), { orderUpdates: true });
  const [page, setPage] = useState({ name: 'home' });
  const [toast, setToast] = useState('');

  const load = () => {
    setStatus('loading');
    Promise.all([getProducts(), getNotifications()])
      .then(([p, n]) => { setProducts(p); setNotes((old) => old ?? n); setStatus('ready'); })
      .catch(() => setStatus('error'));
  };
  useEffect(load, []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const go = (name, extra = {}) => { setPage({ name, ...extra }); window.scrollTo(0, 0); };
  const find = (id) => products.find((p) => p.id === id);

  const setQty = (id, qty) => setCart((c) => {
    const next = { ...c };
    const max = find(id)?.stock ?? 0;
    const q = Math.min(Math.max(0, Math.floor(qty) || 0), max);
    if (q) next[id] = q; else delete next[id];
    return next;
  });
  const addToCart = (id, qty = 1) => {
    setQty(id, (cart[id] ?? 0) + qty);
    setToast(`${find(id)?.name} added to cart`);
  };
  const toggleWish = (id) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  const items = Object.entries(cart)
    .map(([id, qty]) => ({ product: find(id), qty }))
    .filter((i) => i.product);
  const subtotal = items.reduce((s, i) => s + i.qty * i.product.price, 0);
  const delivery = items.length ? DELIVERY_FEE : 0;

  // Demo order: saved in this browser only, nothing is sent or charged
  const placeOrder = (address, payment) => {
    const order = {
      id: `DEMO-${Date.now()}`, date: new Date().toISOString(), address, payment,
      items: items.map((i) => ({ id: i.product.id, name: i.product.name, qty: i.qty, unit: i.product.unit, price: i.product.price })),
      total: subtotal + delivery, status: 'Pending', paymentStatus: 'Unpaid',
    };
    setOrders((o) => [order, ...o]);
    setCart({});
    go('order', { id: order.id, placed: true });
  };

  const value = {
    products, status, load, cart, items, subtotal, delivery, setQty, addToCart, wishlist, toggleWish,
    orders, setOrders, placeOrder, addresses, setAddresses, profile, setProfile,
    notes: notes ?? [], setNotes, prefs, setPrefs, page, go, find, toast, setToast, onLogout,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
