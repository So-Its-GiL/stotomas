import { Link } from 'react-router-dom'
import Icon, { type IconName } from '../components/Icon'
import PageHero from '../components/PageHero'

const VALUES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'heart', title: 'Our mission', text: 'To make medicine and basic care easy to reach for every family in Sto. Tomas, by giving barangay health centers a simple, reliable system for inventory, appointments and patient updates.' },
  { icon: 'star', title: 'Our vision', text: 'A Sto. Tomas where no one is turned away because medicine ran out, where every barangay knows what it has, and where health workers spend more time with patients than with paperwork.' },
  { icon: 'user', title: 'Who we are', text: 'A team of health workers and developers from Sto. Tomas who built this system together. We know the barangays, the queues and the stockouts, and we built the tool we wished we had.' },
]

const FEATURES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'box', title: 'Medicine inventory', text: 'Every barangay station tracks stock, prices and expiry dates in one place.' },
  { icon: 'map', title: 'Stock heatmap', text: 'See at a glance which barangay is running low, so medicine can be moved before it runs out.' },
  { icon: 'mail', title: 'SMS updates', text: 'Patients get a text when their appointment is approved, with the date and time.' },
  { icon: 'calendar', title: 'Online appointments', text: 'Request a check-up from home instead of lining up before the center opens.' },
]

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title={<>Healthcare that <em>knows its barangays.</em></>}>
        <p>The Sto. Tomas Health Center system connects the 7 barangay health stations of Santo Tomas, Pampanga.</p>
      </PageHero>

      <section className="section pt-0">
        <div className="container about-split">
          <div className="about-photo" data-reveal>
            <img src="/img/nurse.webp" srcSet="/img/nurse-500.webp 500w, /img/nurse.webp 900w" sizes="(max-width: 900px) 80vw, 36vw" alt="Smiling doctor in a white coat" loading="lazy" />
          </div>
          <div className="values">
            {VALUES.map((v, i) => (
              <div key={v.title} className="value" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="service-icon"><Icon name={v.icon} size={22} /></span>
                <div><h2>{v.title}</h2><p>{v.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">What the system does</span>
            <h2>Four tools, one health center</h2>
          </div>
          <div className="feature-grid">
            {FEATURES.map((f, i) => (
              <div key={f.title} className="feature" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="feature-num">0{i + 1}</span>
                <Icon name={f.icon} size={28} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band" data-reveal>
            <div>
              <h2>Need medicine today?</h2>
              <p>Check the stock at your barangay, then reserve it for pickup.</p>
            </div>
            <Link to="/shop" className="btn btn-light btn-lg">Go to shop <Icon name="arrow" size={18} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
