import { useState } from 'react'

export default function AdminSettings({ profile, onSave }) {
  const [form, setForm] = useState(profile)
  const [saved, setSaved] = useState(false)

  function update(field, value) {
    setForm({ ...form, [field]: value })
    setSaved(false)
  }

  function handleSubmit(e) {
    e.preventDefault() // stop the browser from reloading the page
    onSave(form)
    setSaved(true)
  }

  return (
    <>
      <h1>Settings</h1>
      <form className="adm-card adm-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input required value={form.name} onChange={(e) => update('name', e.target.value)} />
        </label>
        <label>
          Email
          <input type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} />
        </label>
        <label className="adm-check">
          <input type="checkbox" checked={form.emailAlerts} onChange={(e) => update('emailAlerts', e.target.checked)} />
          Email me about new products waiting for approval
        </label>
        <button type="submit" className="adm-primary">Save</button>
        {saved && <p role="status">Saved for this session. It resets when you reload.</p>}
      </form>
    </>
  )
}
