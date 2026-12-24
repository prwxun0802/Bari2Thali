import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import FarmScene from './components/FarmScene.jsx'
import Footer from './components/Footer.jsx'
import Icon from './components/Icon.jsx'
import Navbar from './components/Navbar.jsx'
import { features, roles, steps } from './data.js'
import './landing.css'

export default function LandingPage() {
  const { hash, key } = useLocation()

  // Scroll to the section named in the URL, or to the top
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hash, key])

  return (
    <div className="lp">
      <Navbar />
      <main>
        <section id="home" className="lp-wrap lp-hero">
          <div>
            <h1>Fresh from the farm, straight to your home</h1>
            <p>Bari2Thali connects farmers directly with customers, so growers can sell their produce and families know where their food comes from.</p>
            <div className="lp-actions">
              <Link to="/register?role=customer" className="lp-btn lp-primary">Shop fresh produce</Link>
              <Link to="/register?role=farmer" className="lp-btn">Sell your harvest</Link>
            </div>
          </div>
          <FarmScene />
        </section>

        <section id="roles" className="lp-wrap lp-section">
          <h2>Choose your role</h2>
          <div className="lp-grid">
            {roles.map((r) => (
              <article key={r.id} className="lp-card lp-role">
                <Icon name={r.icon} />
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <Link to={`/login?role=${r.id}`} className="lp-btn lp-primary">{r.button}</Link>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="lp-wrap lp-section">
          <h2>How it works</h2>
          <ol className="lp-grid">
            {steps.map((s, i) => (
              <li key={s.title} className="lp-card">
                <span className="lp-step">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="lp-wrap lp-section lp-about">
          <h2>About Bari2Thali</h2>
          <p>“Bari” means farm field and “thali” means plate. Our goal is to shorten the path between the two. Farmers get a direct way to reach buyers, and customers get a simple way to order produce and see its price.</p>
        </section>

        <section id="features" className="lp-wrap lp-section">
          <h2>Why Bari2Thali</h2>
          <div className="lp-grid">
            {features.map((f) => (
              <article key={f.title} className="lp-card">
                <Icon name={f.icon} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
