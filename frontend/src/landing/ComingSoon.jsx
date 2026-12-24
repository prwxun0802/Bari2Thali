import { Link } from 'react-router'
import Navbar from './components/Navbar.jsx'
import './landing.css'

// Temporary page. Replace its route in App.jsx when the real dashboard is ready.
export default function ComingSoon({ title }) {
  return (
    <div className="lp">
      <Navbar />
      <main className="lp-wrap lp-auth">
        <div className="lp-card">
          <h1>{title}</h1>
          <p>This dashboard has not been added to the project yet.</p>
          <Link to="/" className="lp-btn lp-primary">Back to home</Link>
        </div>
      </main>
    </div>
  )
}
