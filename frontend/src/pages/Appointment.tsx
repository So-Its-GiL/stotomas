import { useState, type FormEvent } from 'react'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import { barangays } from '../lib/data'
import { addAppointment, makeRef } from '../lib/store'

const SERVICES = ['General check-up', 'Prenatal check-up', 'Child immunization', 'Blood pressure monitoring', 'Diabetes check', 'Family planning', 'TB DOTS', 'Dental check-up']

const empty = { firstName: '', lastName: '', phone: '', gender: '', birthDate: '', barangay: '', service: '', preferredDate: '', message: '' }

export default function Appointment() {
  const [f, setF] = useState(empty)
  const [done, setDone] = useState<string | null>(null)
  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const ref = makeRef('APT')
    addAppointment({ ref, ...f, status: 'Pending', createdAt: new Date().toISOString() })
    setDone(ref)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const minDate = new Date(Date.now() + 86400000).toISOString().slice(0, 10)

  return (
    <>
      <PageHero eyebrow="Appointments" title={<>Book a visit, <em>skip the line.</em></>}>
        <p>Send a request and the health center will confirm your schedule by SMS.</p>
      </PageHero>

      <section className="section pt-0">
        <div className="container appt-grid">
          <div className="card form-card">
            {done ? (
              <div className="success">
                <div className="done-check"><Icon name="check" size={34} /></div>
                <h2>Request sent!</h2>
                <p>Your reference number is</p>
                <p className="ref">{done}</p>
                <p className="muted">We'll text <strong>{f.phone}</strong> once your schedule is approved. This is a demo, so the request is saved only in this browser.</p>
                <button className="btn btn-primary" onClick={() => { setF(empty); setDone(null) }}>Book another</button>
              </div>
            ) : (
              <form onSubmit={submit} className="form">
                <h2>Patient details</h2>
                <div className="form-row">
                  <label>First name<input required value={f.firstName} onChange={set('firstName')} autoComplete="given-name" /></label>
                  <label>Last name<input required value={f.lastName} onChange={set('lastName')} autoComplete="family-name" /></label>
                </div>
                <div className="form-row">
                  <label>Mobile number<input required inputMode="tel" pattern="[0-9 +]{10,15}" placeholder="0917 123 4567" value={f.phone} onChange={set('phone')} autoComplete="tel" /></label>
                  <label>Date of birth<input required type="date" value={f.birthDate} onChange={set('birthDate')} max={new Date().toISOString().slice(0, 10)} /></label>
                </div>
                <fieldset className="radio-row">
                  <legend>Sex</legend>
                  {['Female', 'Male'].map((g) => (
                    <label key={g} className={`radio ${f.gender === g ? 'is-on' : ''}`}>
                      <input type="radio" name="gender" value={g} required checked={f.gender === g} onChange={set('gender')} />{g}
                    </label>
                  ))}
                </fieldset>
                <h2>Visit</h2>
                <div className="form-row">
                  <label>Service
                    <select required value={f.service} onChange={set('service')}>
                      <option value="" disabled>Choose a service</option>
                      {SERVICES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </label>
                  <label>Barangay health station
                    <select required value={f.barangay} onChange={set('barangay')}>
                      <option value="" disabled>Choose a barangay</option>
                      {barangays.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                  </label>
                </div>
                <label>Preferred date<input required type="date" min={minDate} value={f.preferredDate} onChange={set('preferredDate')} /></label>
                <label>What's the visit for? <span className="opt">(optional)</span><textarea rows={4} value={f.message} onChange={set('message')} placeholder="e.g. Fever for 2 days, refill of maintenance medicine…" /></label>
                <button className="btn btn-primary btn-lg btn-block" type="submit">Request appointment <Icon name="arrow" size={18} /></button>
              </form>
            )}
          </div>

          <aside className="appt-side">
            <div className="card info-card">
              <h3><Icon name="clock" size={18} /> Clinic hours</h3>
              <ul className="hours">
                <li><span>Mon to Fri</span><strong>8:00 AM to 5:00 PM</strong></li>
                <li><span>Saturday</span><strong>8:00 AM to 12:00 NN</strong></li>
                <li><span>Sunday & holidays</span><strong>Closed</strong></li>
              </ul>
            </div>
            <div className="card info-card">
              <h3><Icon name="check" size={18} /> What to bring</h3>
              <ul className="checks">
                <li>Any valid ID or barangay certificate</li>
                <li>PhilHealth ID or number, if you have one</li>
                <li>Old prescriptions and lab results</li>
                <li>Baby book for immunization visits</li>
              </ul>
            </div>
            <div className="card info-card info-dark">
              <h3><Icon name="alert" size={18} /> Emergency?</h3>
              <p>Don't wait for an appointment. Call <strong>911</strong> or go to the nearest hospital.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
