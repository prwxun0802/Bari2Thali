import React, { useState } from 'react';
import { useConsumer } from '../context/ConsumerContext';
import { Grid, Empty } from '../components/Shared';
import AddressForm, { formatAddress } from '../components/AddressForm';

export function Wishlist() {
  const { products, wishlist, toggleWish, addToCart, go } = useConsumer();
  const list = products.filter((p) => wishlist.includes(p.id));
  if (!list.length) return <Empty text="No saved products yet." action={() => go('browse')} label="Browse products" />;
  const move = (p) => { addToCart(p.id); toggleWish(p.id); };
  return (
    <>
      <h1>Wishlist</h1>
      <Grid list={list} />
      <h2>Move to cart</h2>
      <div className="k2g-row">
        {list.filter((p) => p.stock > 0).map((p) => <button key={p.id} className="k2g-chip" onClick={() => move(p)}>{p.name} →</button>)}
      </div>
    </>
  );
}

export function Profile() {
  const { profile, setProfile, addresses, setAddresses, setToast } = useConsumer();
  const [draft, setDraft] = useState(null);
  const [editing, setEditing] = useState(null); // address being added or edited
  const [error, setError] = useState('');
  const saveProfile = (e) => {
    e.preventDefault();
    if (!draft.name.trim()) return setError('Name is required.');
    if (draft.email && !/^\S+@\S+\.\S+$/.test(draft.email)) return setError('Enter a valid email.');
    setProfile(draft); setDraft(null); setError(''); setToast('Profile saved in this browser');
  };
  const saveAddress = (a) => {
    setAddresses((list) => a.id
      ? list.map((x) => (x.id === a.id ? a : x))
      : [...list, { ...a, id: `a${Date.now()}`, isDefault: !list.length }]);
    setEditing(null);
  };
  const remove = (id) => setAddresses((list) => {
    const rest = list.filter((a) => a.id !== id);
    return rest.some((a) => a.isDefault) ? rest : rest.map((a, i) => ({ ...a, isDefault: i === 0 }));
  });
  return (
    <>
      <h1>My profile</h1>
      {draft ? (
        <form className="k2g-card k2g-form" onSubmit={saveProfile} noValidate>
          {[['name', 'Full name'], ['email', 'Email'], ['phone', 'Phone']].map(([k, l]) => (
            <label key={k}>{l}<input value={draft[k]} onChange={(e) => setDraft({ ...draft, [k]: e.target.value })} /></label>
          ))}
          {error && <p className="k2g-error" role="alert">{error}</p>}
          <div className="k2g-row">
            <button className="k2g-btn">Save</button>
            <button type="button" className="k2g-btn k2g-ghost" onClick={() => setDraft(null)}>Cancel</button>
          </div>
        </form>
      ) : (
        <div className="k2g-card">
          <div className="k2g-avatar">{profile.name.charAt(0).toUpperCase()}</div>
          <h2>{profile.name}</h2>
          <p>{profile.email || 'No email'} · {profile.phone || 'No phone'}</p>
          <button className="k2g-btn" onClick={() => setDraft(profile)}>Edit profile</button>
        </div>
      )}
      <h2>Addresses</h2>
      {addresses.map((a) => (
        <div key={a.id} className="k2g-card">
          <p>{formatAddress(a)} {a.isDefault && <span className="k2g-badge">Default</span>}</p>
          <div className="k2g-row">
            <button className="k2g-btn k2g-ghost" onClick={() => setEditing(a)}>Edit</button>
            <button className="k2g-btn k2g-ghost" onClick={() => remove(a.id)}>Delete</button>
            {!a.isDefault && <button className="k2g-btn k2g-ghost" onClick={() => setAddresses((l) => l.map((x) => ({ ...x, isDefault: x.id === a.id })))}>Set default</button>}
          </div>
        </div>
      ))}
      {editing
        ? <AddressForm key={editing.id ?? 'new'} initial={editing} onSave={saveAddress} onCancel={() => setEditing(null)} />
        : <button className="k2g-btn" onClick={() => setEditing({})}>Add address</button>}
    </>
  );
}

export function Notifications() {
  const { notes, setNotes } = useConsumer();
  if (!notes.length) return <Empty text="No notifications." />;
  return (
    <>
      <h1>Notifications</h1>
      <p className="k2g-note">These are sample notifications.</p>
      <div className="k2g-row">
        <button className="k2g-btn" onClick={() => setNotes(notes.map((n) => ({ ...n, read: true })))}>Mark all as read</button>
        <button className="k2g-btn k2g-ghost" onClick={() => setNotes([])}>Clear all</button>
      </div>
      {notes.map((n) => (
        <div key={n.id} className="k2g-card">
          <h3>{!n.read && '● '}{n.title}</h3><p>{n.body}</p>
          {!n.read && <button className="k2g-btn k2g-ghost" onClick={() => setNotes(notes.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}>Mark as read</button>}
        </div>
      ))}
    </>
  );
}

export function Settings() {
  const { prefs, setPrefs, onLogout } = useConsumer();
  return (
    <>
      <h1>Settings</h1>
      <div className="k2g-card">
        <label><input type="checkbox" checked={prefs.orderUpdates} onChange={(e) => setPrefs({ ...prefs, orderUpdates: e.target.checked })} /> Order update preference (saved in this browser only)</label>
        <p className="k2g-muted">Password and privacy controls need your team's authentication system.</p>
        {onLogout
          ? <button className="k2g-btn" onClick={onLogout}>Log out</button>
          : <p className="k2g-muted">Logout appears once your existing logout function is connected.</p>}
      </div>
    </>
  );
}
