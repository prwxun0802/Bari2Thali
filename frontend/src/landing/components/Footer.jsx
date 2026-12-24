import { Link } from 'react-router'
import { contact, navLinks, roles } from '../data.js'

export default function Footer() {
  return (
    <footer id="contact" className="lp-footer">
      <div className="lp-wrap lp-footer-grid">
        <div>
          <div className="lp-brand">Bari2Thali</div>
          <p>From the farm to your home.</p>
        </div>
        <div>
          <h3>Contact</h3>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{contact.phone}</span>
          <span>{contact.address}</span>
        </div>
        <div>
          <h3>Useful links</h3>
          {navLinks.map(({ to, label }) => <Link key={to} to={to}>{label}</Link>)}
          {roles.map((r) => <Link key={r.id} to={`/login?role=${r.id}`}>{r.title} login</Link>)}
        </div>
        <div>
          <h3>Follow us</h3>
          {contact.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
          ))}
        </div>
      </div>
      <p className="lp-copy">© {new Date().getFullYear()} Bari2Thali</p>
    </footer>
  )
}
