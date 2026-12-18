import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon, { type IconName } from '../components/Icon'
import ProductArt from '../components/ProductArt'
import { barangayById, barangays, categories, categoryById, daysUntil, formatDate, peso, productById, products, stockAt, stockLevel } from '../lib/data'
import { getAppointments, getReservations, getSession, saveAppointments, setSession, type Appointment } from '../lib/store'

type Tab = 'overview' | 'inventory' | 'requests' | 'reservations'
const TABS: { id: Tab; label: string; icon: IconName }[] = [
  { id: 'overview', label: 'Overview', icon: 'grid' },
  { id: 'inventory', label: 'Inventory', icon: 'box' },
  { id: 'requests', label: 'Requests', icon: 'calendar' },
  { id: 'reservations', label: 'Reservations', icon: 'cart' },
]

export default function Dashboard() {
  const nav = useNavigate()
  const session = getSession() ?? { name: 'Admin', role: 'admin' as const }
  const [tab, setTab] = useState<Tab>('overview')
  const [appts, setAppts] = useState<Appointment[]>(getAppointments)
  const reservations = useMemo(getReservations, [])
  const [brgy, setBrgy] = useState('all')
  const [q, setQ] = useState('')

  const units = products.reduce((a, p) => a + stockAt(p, 'all'), 0)
  const value = products.reduce((a, p) => a + stockAt(p, 'all') * p.price, 0)
  const lowItems = products.flatMap((p) => barangays.filter((b) => stockLevel(p.stock[b.id], b.id) !== 'ok').map((b) => ({ p, b })))
  const expSoon = products.filter((p) => daysUntil(p.expiry) <= 120)
  const pending = appts.filter((a) => a.status === 'Pending').length

  const setStatus = (ref: string, status: Appointment['status']) => {
    const next = appts.map((a) => (a.ref === ref ? { ...a, status } : a))
    setAppts(next)
    saveAppointments(next)
  }

  const inv = products.filter((p) => !q || p.name.toLowerCase().includes(q.toLowerCase()))
  const catTotals = categories.map((c) => ({ c, v: products.filter((p) => p.category === c.id).reduce((a, p) => a + stockAt(p, brgy), 0) }))
  const catMax = Math.max(...catTotals.map((x) => x.v), 1)

  const logout = () => { setSession(null); nav('/') }

  return (
    <div className="dash">
      <aside className="dash-side">
        <Link to="/" className="brand brand-light"><img src="/img/logo.webp" alt="" width="36" height="32" /><span><strong>Sto. Tomas</strong><small>Admin</small></span></Link>
        <nav>
          {TABS.map((t) => (
            <button key={t.id} className={tab === t.id ? 'is-active' : ''} onClick={() => setTab(t.id)}>
              <Icon name={t.icon} size={18} /> <span>{t.label}</span>
              {t.id === 'requests' && pending > 0 && <em>{pending}</em>}
            </button>
          ))}
        </nav>
        <div className="dash-side-foot">
          <Link to="/" className="dash-link"><Icon name="arrow" size={16} /> View site</Link>
          <button className="dash-link" onClick={logout}><Icon name="logout" size={16} /> Log out</button>
        </div>
      </aside>

      <div className="dash-main">
        <header className="dash-top">
          <div>
            <p className="muted small">Welcome back,</p>
            <h1>{session.name}</h1>
          </div>
          <div className="dash-top-right">
            <span className="tag tag-demo">Demo data</span>
            <button className="icon-btn dash-logout" onClick={logout} aria-label="Log out"><Icon name="logout" /></button>
          </div>
        </header>

        {tab === 'overview' && (
          <>
            <div className="kpis">
              {[
                ['Units in stock', units.toLocaleString(), 'box', 'k1'],
                ['Stock value', peso(value).replace('.00', ''), 'chart', 'k2'],
                ['Low / out alerts', lowItems.length.toString(), 'alert', 'k3'],
                ['Pending requests', pending.toString(), 'calendar', 'k4'],
              ].map(([l, v, ic, k]) => (
                <div key={l} className={`kpi ${k}`}>
                  <span className="kpi-icon"><Icon name={ic as IconName} size={20} /></span>
                  <strong>{v}</strong><span>{l}</span>
                </div>
              ))}
            </div>
            <div className="dash-grid">
              <div className="card">
                <div className="card-head">
                  <h2>Stock by category</h2>
                  <select className="select-plain" value={brgy} onChange={(e) => setBrgy(e.target.value)} aria-label="Barangay">
                    <option value="all">All barangays</option>
                    {barangays.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select>
                </div>
                <ul className="hbar">
                  {catTotals.map(({ c, v }) => (
                    <li key={c.id}>
                      <span>{c.name}</span>
                      <span className="hbar-track"><span style={{ width: `${(v / catMax) * 100}%`, background: c.color }} /></span>
                      <strong>{v.toLocaleString()}</strong>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card">
                <div className="card-head"><h2>Needs attention</h2><span className="muted small">{lowItems.length} alerts</span></div>
                <ul className="attention">
                  {lowItems.slice(0, 7).map(({ p, b }) => (
                    <li key={p.id + b.id}>
                      <span className={`dot dot-${p.stock[b.id] === 0 ? 'out' : 'low'}`} />
                      <div><strong>{p.name}</strong><small>{b.name}</small></div>
                      <span className={`tag ${p.stock[b.id] === 0 ? 'tag-danger' : 'tag-warn'}`}>{p.stock[b.id] === 0 ? 'Out' : `${p.stock[b.id]} left`}</span>
                    </li>
                  ))}
                </ul>
                <button className="link-btn" onClick={() => setTab('inventory')}>Open inventory</button>
              </div>
              <div className="card">
                <div className="card-head"><h2>Expiring soon</h2><span className="muted small">within 120 days</span></div>
                <ul className="attention">
                  {expSoon.map((p) => (
                    <li key={p.id}>
                      <span className="dot dot-low" />
                      <div><strong>{p.name}</strong><small>{formatDate(p.expiry)}</small></div>
                      <span className={`tag ${daysUntil(p.expiry) <= 60 ? 'tag-danger' : 'tag-warn'}`}>{daysUntil(p.expiry)}d</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card">
                <div className="card-head"><h2>Latest requests</h2></div>
                <ul className="attention">
                  {appts.slice(0, 4).map((a) => (
                    <li key={a.ref}>
                      <span className="avatar">{a.firstName[0]}{a.lastName[0]}</span>
                      <div><strong>{a.firstName} {a.lastName}</strong><small>{a.service}</small></div>
                      <span className={`tag status-${a.status.toLowerCase()}`}>{a.status}</span>
                    </li>
                  ))}
                </ul>
                <button className="link-btn" onClick={() => setTab('requests')}>Manage requests</button>
              </div>
            </div>
          </>
        )}

        {tab === 'inventory' && (
          <div className="card">
            <div className="card-head wrap">
              <h2>Inventory</h2>
              <div className="inv-tools">
                <label className="select select-sm"><Icon name="search" size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search inventory" /></label>
                <label className="select select-sm"><Icon name="pin" size={16} />
                  <select value={brgy} onChange={(e) => setBrgy(e.target.value)} aria-label="Barangay">
                    <option value="all">All barangays</option>
                    {barangays.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select>
                </label>
              </div>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Product</th><th>Category</th><th>Type</th><th className="num">Price</th><th className="num">Qty</th><th>Expiry</th><th>Status</th></tr></thead>
                <tbody>
                  {inv.map((p) => {
                    const n = stockAt(p, brgy)
                    const lvl = stockLevel(n, brgy)
                    const d = daysUntil(p.expiry)
                    return (
                      <tr key={p.id}>
                        <td data-label="Product"><div className="cell-prod"><span className="cell-art"><ProductArt p={p} /></span><div><strong>{p.name}</strong><small>{p.strength !== '—' ? p.strength : p.pack}</small></div></div></td>
                        <td data-label="Category">{categoryById[p.category].name}</td>
                        <td data-label="Type">{p.form}{p.rx && <span className="tag tag-rx tag-xs">Rx</span>}</td>
                        <td data-label="Price" className="num">{peso(p.price)}</td>
                        <td data-label="Qty" className="num"><strong>{n}</strong></td>
                        <td data-label="Expiry"><span className={d <= 120 ? 'text-warn' : ''}>{formatDate(p.expiry)}</span></td>
                        <td data-label="Status"><span className={`stock-pill stock-${lvl}`}><span className="dot" />{lvl === 'out' ? 'Out' : lvl === 'low' ? 'Low' : 'OK'}</span></td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'requests' && (
          <div className="card">
            <div className="card-head"><h2>Appointment requests</h2><span className="muted small">Approving would send an SMS in the full version</span></div>
            <div className="req-list">
              {appts.map((a) => (
                <div key={a.ref} className="req">
                  <span className="avatar">{a.firstName[0]}{a.lastName[0]}</span>
                  <div className="req-info">
                    <strong>{a.firstName} {a.lastName}</strong>
                    <small>{a.service} · {barangayById[a.barangay]?.name ?? a.barangay}</small>
                    <small><Icon name="calendar" size={13} /> {formatDate(a.preferredDate)} · <Icon name="phone" size={13} /> {a.phone}</small>
                    {a.message && <p>"{a.message}"</p>}
                  </div>
                  <div className="req-actions">
                    <span className={`tag status-${a.status.toLowerCase()}`}>{a.status}</span>
                    {a.status === 'Pending' && (
                      <div>
                        <button className="btn btn-primary btn-sm" onClick={() => setStatus(a.ref, 'Approved')}>Approve</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => setStatus(a.ref, 'Declined')}>Decline</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'reservations' && (
          <div className="card">
            <div className="card-head"><h2>Pickup reservations</h2></div>
            {reservations.length === 0 ? (
              <div className="empty">
                <Icon name="cart" size={34} />
                <h3>No reservations yet.</h3>
                <p>Reserve something in the shop and it shows up here.</p>
                <Link to="/shop" className="btn btn-primary">Open shop</Link>
              </div>
            ) : (
              <div className="req-list">
                {reservations.map((r) => (
                  <div key={r.ref} className="req">
                    <span className="avatar">{r.name.slice(0, 2).toUpperCase()}</span>
                    <div className="req-info">
                      <strong>{r.name} <small className="mono">{r.ref}</small></strong>
                      <small>{barangayById[r.barangay]?.name} · {r.phone}</small>
                      <p>{r.items.map((i) => `${i.qty}× ${productById[i.id]?.name}`).join(', ')}</p>
                    </div>
                    <div className="req-actions"><strong>{peso(r.total)}</strong></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
