import React, { useState } from 'react';

const FIELDS = [
  ['name', 'Full name'], ['phone', 'Phone number'], ['province', 'Province'], ['district', 'District'],
  ['municipality', 'Municipality'], ['ward', 'Ward number'], ['street', 'Street or locality'], ['notes', 'Delivery instructions (optional)'],
];
const PROVINCES = ['Koshi', 'Madhesh', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim'];

export const formatAddress = (a) =>
  `${a.name}, ${a.phone}, ${a.street}, ${a.municipality}-${a.ward}, ${a.district}, ${a.province}`;

export default function AddressForm({ initial = {}, onSave, onCancel }) {
  const [a, setA] = useState(initial);
  const [error, setError] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const missing = FIELDS.find(([k]) => k !== 'notes' && !String(a[k] ?? '').trim());
    if (missing) return setError(`Please enter: ${missing[1]}`);
    if (!/^9[678]\d{8}$/.test(a.phone.trim())) return setError('Enter a 10-digit Nepali mobile number.');
    if (!/^([1-9]|[12]\d|3[0-3])$/.test(a.ward.trim())) return setError('Ward number must be 1 to 33.');
    onSave(a);
  };
  return (
    <form className="k2g-card k2g-form" onSubmit={submit} noValidate>
      {FIELDS.map(([k, label]) => (
        <label key={k}>{label}
          {k === 'province'
            ? <select value={a[k] ?? ''} onChange={(e) => setA({ ...a, [k]: e.target.value })}>
                <option value="">Select</option>{PROVINCES.map((p) => <option key={p}>{p}</option>)}
              </select>
            : <input value={a[k] ?? ''} onChange={(e) => setA({ ...a, [k]: e.target.value })} />}
        </label>
      ))}
      {error && <p className="k2g-error" role="alert">{error}</p>}
      <div className="k2g-row">
        <button className="k2g-btn">Save address</button>
        {onCancel && <button type="button" className="k2g-btn k2g-ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
