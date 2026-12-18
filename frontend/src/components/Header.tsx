import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '../lib/cart'
import Icon from './Icon'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/availability', label: 'Stock map' },
  { to: '/appointment', label: 'Appointment' },
  { to: '/about', label: 'About' },
]

export default function Header() {
  const { count, setOpen } = useCart()
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setMenu(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
  }, [menu])

  return (
    <>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-row">
        <Link to="/" className="brand" aria-label="Sto. Tomas Health Center home">
          <img src="/img/logo.webp" alt="" width="40" height="36" />
          <span>
            <strong>Sto. Tomas</strong>
            <small>Health Center</small>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link to="/login" className="btn btn-ghost btn-sm hide-sm">
            <Icon name="user" size={18} /> Log in
          </Link>
          <button className="icon-btn cart-btn" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}>
            <Icon name="cart" />
            {count > 0 && <span className="badge">{count}</span>}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label="Menu">
            <Icon name={menu ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>

      <div className={`mobile-menu ${menu ? 'is-open' : ''}`} aria-hidden={!menu}>
        <nav aria-label="Mobile">
          {NAV.map((n, i) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} style={{ transitionDelay: `${menu ? 60 + i * 40 : 0}ms` }}>
              {n.label}
              <Icon name="arrow" size={18} />
            </NavLink>
          ))}
          <NavLink to="/login" style={{ transitionDelay: `${menu ? 260 : 0}ms` }}>
            Log in <Icon name="user" size={18} />
          </NavLink>
        </nav>
        <p className="mobile-menu-foot">Open Mon to Sat, 8:00 AM to 5:00 PM</p>
      </div>
    </>
  )
}
