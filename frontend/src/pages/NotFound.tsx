import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container">
        <span className="eyebrow">404</span>
        <h1>We couldn't find that page.</h1>
        <p>It may have moved. Try the shop or go back home.</p>
        <div className="hero-ctas">
          <Link to="/" className="btn btn-primary">Go home</Link>
          <Link to="/shop" className="btn btn-ghost">Medicine shop</Link>
        </div>
      </div>
    </section>
  )
}
