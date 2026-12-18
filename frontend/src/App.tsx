import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Availability from './pages/Availability'
import Appointment from './pages/Appointment'
import About from './pages/About'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'
import { useReveal } from './lib/useReveal'

const TITLES: Record<string, string> = {
  '/': 'Sto. Tomas Health Center',
  '/shop': 'Medicine Shop · Sto. Tomas Health Center',
  '/availability': 'Stock Map · Sto. Tomas Health Center',
  '/appointment': 'Book an Appointment · Sto. Tomas Health Center',
  '/about': 'About · Sto. Tomas Health Center',
  '/login': 'Log in · Sto. Tomas Health Center',
  '/dashboard': 'Dashboard · Sto. Tomas Health Center',
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = TITLES[pathname] ?? 'Sto. Tomas Health Center'
  }, [pathname])
  useReveal()

  const bare = pathname === '/dashboard'
  return (
    <>
      {!bare && <Header />}
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/availability" element={<Availability />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!bare && <Footer />}
      <CartDrawer />
    </>
  )
}
