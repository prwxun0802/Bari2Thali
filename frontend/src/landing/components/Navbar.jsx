import { useState } from 'react'
import { Link } from 'react-router'
import { navLinks } from '../data.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="lp-navbar">
      <div className="lp-wrap lp-navbar-row">
        <Link to="/#home" className="lp-brand" onClick={close}>Bari2Thali</Link>
        <button type="button" className="lp-menu" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          ☰
        </button>
        <nav className={open ? 'is-open' : ''}>
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to} onClick={close}>{label}</Link>
          ))}
          <Link to="/login" className="lp-btn" onClick={close}>Login</Link>
          <Link to="/register" className="lp-btn lp-primary" onClick={close}>Register</Link>
        </nav>
      </div>
    </header>
  )
}
