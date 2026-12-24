import { Link, useSearchParams } from 'react-router'
import Navbar from './components/Navbar.jsx'
import { roles } from './data.js'
import './landing.css'

// Layout only. Connect onSubmit to the backend when the auth API exists.
export default function AuthPage({ mode }) {
  const [params, setParams] = useSearchParams()
  const isLogin = mode === 'login'
  // Admin accounts should not be self-registered
  const choices = isLogin ? roles : roles.filter((r) => r.id !== 'admin')
  const role = choices.find((r) => r.id === params.get('role')) ?? choices.find((r) => r.id === 'customer')

  return (
    <div className="lp">
      <Navbar />
      <main className="lp-wrap lp-auth">
        <form className="lp-card" onSubmit={(e) => e.preventDefault()}>
          <h1>{isLogin ? 'Login' : 'Create account'}</h1>
          <p className="lp-note">Sign-in is not connected yet.</p>
          <label>
            I am a
            <select value={role.id} onChange={(e) => setParams({ role: e.target.value })}>
              {choices.map((r) => <option key={r.id} value={r.id}>{r.title}</option>)}
            </select>
          </label>
          {!isLogin && <label>Full name<input name="name" autoComplete="name" /></label>}
          <label>Email<input type="email" name="email" autoComplete="email" /></label>
          <label>Password<input type="password" name="password" autoComplete={isLogin ? 'current-password' : 'new-password'} /></label>
          <button type="submit" className="lp-btn lp-primary" disabled>{isLogin ? 'Login' : 'Register'}</button>
          <Link to={role.dashboard}>Preview {role.title.toLowerCase()} dashboard without signing in</Link>
        </form>
      </main>
    </div>
  )
}
