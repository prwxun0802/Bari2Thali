import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import AdminDashboard from './admin/AdminDashboard.jsx'
import ConsumerDashboard from './consumer/ConsumerDashboard.jsx'
import RequireRole from './auth/RequireRole.jsx'
import AuthPage from './landing/AuthPage.jsx'
import LandingPage from './landing/LandingPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage key="login" mode="login" />} />
        <Route path="/register" element={<AuthPage key="register" mode="register" />} />
        <Route path="/farmer/*" element={<RequireRole role="farmer"><iframe src="/farmer.html" title="Farmer Dashboard" style={{ position: "fixed", inset: 0, width: "100%", height: "100%", border: 0 }} /></RequireRole>} />
        <Route path="/customer/*" element={<RequireRole role="customer"><ConsumerDashboard onLogout={() => window.location.assign("/")} /></RequireRole>} />
        <Route path="/admin/*" element={<RequireRole role="admin"><AdminDashboard /></RequireRole>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
