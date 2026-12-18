import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon, { type IconName } from '../components/Icon'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import { barangays, products, totalStock, type Product } from '../lib/data'

const SERVICES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'syringe', title: 'Immunization', text: 'Free vaccines for babies and kids under the national schedule, every Wednesday.' },
  { icon: 'baby', title: 'Prenatal care', text: 'Check-ups, vitamins and counseling for moms-to-be from the first trimester.' },
  { icon: 'stethoscope', title: 'Blood pressure & diabetes', text: 'Monthly monitoring and free maintenance medicine for enrolled patients.' },
  { icon: 'heart', title: 'Family planning', text: 'Private counseling and free family planning supplies.' },
  { icon: 'shield', title: 'TB DOTS', text: 'Free diagnosis and full treatment course for tuberculosis.' },
  { icon: 'pill', title: 'Medicine pickup', text: 'Reserve online, then pay and pick up at your barangay health station.' },
]

const PILLARS = [
  { key: 'mission', label: 'Our mission', text: 'To make medicine and basic care easy to reach for every family in Sto. Tomas, by giving our barangay health centers a simple, reliable system for inventory, appointments and patient updates.' },
  { key: 'vision', label: 'Our vision', text: 'A Sto. Tomas where no one is turned away because medicine ran out, where every barangay knows what it has, and where health workers spend more time with patients than with paperwork.' },
  { key: 'who', label: 'Who we are', text: 'A team of health workers and developers from Sto. Tomas who built this system together. We know the barangays, the queues and the stockouts, and we built the tool we wished we had.' },
]

export default function Home() {
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<Product | null>(null)
  const [pillar, setPillar] = useState(PILLARS[0].key)
  const units = products.reduce((a, p) => a + totalStock(p), 0)
  const featured = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 4)
  const freeCount = products.filter((p) => p.freeProgram).length

  const search = (e: FormEvent) => {
    e.preventDefault()
    nav(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : '/shop')
  }

  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="blob b1" /><span className="blob b2" /><span className="grid-lines" />
        </div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-pill"><span className="pulse" /> Serving 7 barangays of Sto. Tomas</span>
            <h1>
              Empowering health,<br /><em>one barangay</em> at a time.
            </h1>
            <p className="lead">
              Check if your medicine is in stock at your barangay, reserve it for pickup, and book a check-up without falling in line.
            </p>
            <form className="hero-search" onSubmit={search} role="search">
              <Icon name="search" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search medicine, e.g. Paracetamol" aria-label="Search medicine" />
              <button className="btn btn-primary" type="submit">Search</button>
            </form>
            <div className="hero-ctas">
              <Link to="/appointment" className="btn btn-dark"><Icon name="calendar" size={18} /> Book an appointment</Link>
              <Link to="/availability" className="btn btn-ghost"><Icon name="map" size={18} /> See stock map</Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo">
              <img src="/img/hero.webp" srcSet="/img/hero-760.webp 760w, /img/hero.webp 1400w" sizes="(max-width: 900px) 92vw, 46vw" alt="Doctor in a white coat with a stethoscope" fetchPriority="high" />
            </div>
            <div className="float-card fc-1">
              <span className="fc-icon ok"><Icon name="check" size={18} /></span>
              <div><strong>Paracetamol 500 mg</strong><small>In stock at 7 of 7 barangays</small></div>
            </div>
            <div className="float-card fc-2">
              <span className="fc-icon blue"><Icon name="calendar" size={18} /></span>
              <div><strong>Next open slot</strong><small>Mon, 9:00 AM · Poblacion</small></div>
            </div>
            <div className="float-card fc-3">
              <span className="fc-big">{freeCount}</span>
              <small>medicines free<br />for enrolled patients</small>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          {[
            [barangays.length.toString(), 'barangay health stations'],
            [products.length.toString(), 'medicines and supplies'],
            [units.toLocaleString(), 'units in stock today'],
            ['6', 'free health services'],
          ].map(([n, l], i) => (
            <div key={l} className="stat" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
              <strong>{n}</strong><span>{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Quick start</span>
            <h2>What do you need today?</h2>
          </div>
          <div className="quick-grid">
            <Link to="/shop" className="quick-card qc-1" data-reveal>
              <span className="qc-icon"><Icon name="pill" size={26} /></span>
              <h3>Medicines</h3>
              <p>Browse {products.length} medicines and supplies. Reserve now, pay when you pick up.</p>
              <span className="qc-link">Go to shop <Icon name="arrow" size={18} /></span>
            </Link>
            <Link to="/availability" className="quick-card qc-2" data-reveal style={{ transitionDelay: '80ms' }}>
              <span className="qc-icon"><Icon name="map" size={26} /></span>
              <h3>Stock locations</h3>
              <p>See which barangay has your medicine before you leave the house.</p>
              <span className="qc-link">Open stock map <Icon name="arrow" size={18} /></span>
            </Link>
            <Link to="/appointment" className="quick-card qc-3" data-reveal style={{ transitionDelay: '160ms' }}>
              <span className="qc-icon"><Icon name="calendar" size={26} /></span>
              <h3>Services</h3>
              <p>Book a check-up, prenatal visit or vaccine. We send an SMS when it's approved.</p>
              <span className="qc-link">Book a visit <Icon name="arrow" size={18} /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="section-head row-head" data-reveal>
            <div>
              <span className="eyebrow">Most requested</span>
              <h2>Popular this month</h2>
            </div>
            <Link to="/shop" className="btn btn-ghost">View all medicines <Icon name="arrow" size={18} /></Link>
          </div>
          <div className="product-grid">
            {featured.map((p, i) => <ProductCard key={p.id} p={p} brgy="all" onOpen={setOpen} index={i} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container services-wrap">
          <div className="services-intro" data-reveal>
            <span className="eyebrow">Free services</span>
            <h2>Care that's close to home</h2>
            <p>Every barangay health station offers these services for free. Walk in, or book ahead to skip the line.</p>
            <img src="/img/staff.webp" srcSet="/img/staff-700.webp 700w, /img/staff.webp 1200w" sizes="(max-width: 900px) 92vw, 34vw" alt="Health worker taking a patient's blood pressure" loading="lazy" />
          </div>
          <div className="services-grid">
            {SERVICES.map((s, i) => (
              <div className="service" key={s.title} data-reveal style={{ transitionDelay: `${(i % 2) * 80}ms` }}>
                <span className="service-icon"><Icon name={s.icon} size={22} /></span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container pillars">
          <div className="pillars-photo" data-reveal>
            <img src="/img/team.webp" srcSet="/img/team-600.webp 600w, /img/team.webp 1000w" sizes="(max-width: 900px) 92vw, 40vw" alt="Nurse and doctor talking in a clinic" loading="lazy" />
          </div>
          <div className="pillars-copy" data-reveal>
            <span className="eyebrow eyebrow-light">About the health center</span>
            <h2>Built in Sto. Tomas, for Sto. Tomas.</h2>
            <div className="tabs" role="tablist">
              {PILLARS.map((p) => (
                <button key={p.key} role="tab" aria-selected={pillar === p.key} className={pillar === p.key ? 'is-active' : ''} onClick={() => setPillar(p.key)}>
                  {p.label}
                </button>
              ))}
            </div>
            {PILLARS.filter((p) => p.key === pillar).map((p) => (
              <p key={p.key} className="pillar-text">{p.text}</p>
            ))}
            <Link to="/about" className="btn btn-light">Read our story <Icon name="arrow" size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band" data-reveal>
            <div>
              <h2>Skip the line on your next visit.</h2>
              <p>Request an appointment in 2 minutes. We'll text you once it's confirmed.</p>
            </div>
            <Link to="/appointment" className="btn btn-light btn-lg">Book an appointment <Icon name="arrow" size={18} /></Link>
          </div>
        </div>
      </section>

      <ProductModal p={open} onClose={() => setOpen(null)} />
    </>
  )
}
