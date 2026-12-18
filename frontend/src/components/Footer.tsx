import { Link } from 'react-router-dom'
import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand brand-light">
            <img src="/img/logo.webp" alt="" width="40" height="36" />
            <span>
              <strong>Sto. Tomas</strong>
              <small>Health Center</small>
            </span>
          </div>
          <p>Medicine inventory, barangay stock tracking and appointments for the 7 barangays of Santo Tomas, Pampanga.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/shop">Medicine shop</Link>
          <Link to="/availability">Stock map</Link>
          <Link to="/appointment">Book an appointment</Link>
          <Link to="/about">About us</Link>
        </div>
        <div>
          <h4>Visit us</h4>
          <p className="footer-line"><Icon name="pin" size={16} /> Municipal Health Office, Poblacion, Sto. Tomas, Pampanga</p>
          <p className="footer-line"><Icon name="clock" size={16} /> Mon to Sat, 8:00 AM to 5:00 PM</p>
          <p className="footer-line"><Icon name="phone" size={16} /> (045) 000 0000 <em>(sample)</em></p>
        </div>
        <div>
          <h4>Emergency</h4>
          <p className="footer-emergency">911</p>
          <p className="muted-light">For life-threatening emergencies, call 911 or go to the nearest hospital.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Sto. Tomas Health Center</span>
        <span>Demo site. Products, prices and stock are sample data.</span>
      </div>
    </footer>
  )
}
