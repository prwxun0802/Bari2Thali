import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import AdminDashboard from './admin/AdminDashboard.jsx'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<AdminDashboard />} />
        <Route path="*" element={<StarterPage />} />
      </Routes>
    </BrowserRouter>
  )
}


export default App
