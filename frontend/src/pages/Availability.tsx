import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import { barangays, categories, daysUntil, formatDate, productById, products, stockLevel } from '../lib/data'

// Sequential blue scale, light (few units) to dark (many units).
const scale = ['#eef4fb', '#cfe0f3', '#a4c5ea', '#6fa2d9', '#3f7cc2', '#1f5aa0', '#123f75']
const shade = (v: number, max: number) => (v === 0 ? '#fde8e4' : scale[Math.min(scale.length - 1, Math.floor((v / max) * (scale.length - 1)) + 1)])
const ink = (v: number, max: number) => (v === 0 ? '#b2412c' : v / max > 0.5 ? '#fff' : '#10233a')

export default function Availability() {
  const [selected, setSelected] = useState('poblacion')
  const [med, setMed] = useState('all')

  const matrix = useMemo(
    () =>
      categories.map((c) => ({
        cat: c,
        cells: barangays.map((b) =>
          products.filter((p) => p.category === c.id).reduce((a, p) => a + p.stock[b.id], 0),
        ),
      })),
    [],
  )
  const matrixMax = Math.max(...matrix.flatMap((r) => r.cells))

  const bubbleValue = (bid: string) =>
    med === 'all' ? products.reduce((a, p) => a + p.stock[bid], 0) : productById[med].stock[bid]
  const bubbleMax = Math.max(...barangays.map((b) => bubbleValue(b.id)), 1)

  const brgy = barangays.find((b) => b.id === selected)!
  const out = products.filter((p) => p.stock[selected] === 0)
  const low = products.filter((p) => stockLevel(p.stock[selected], selected) === 'low')
  const expiring = products.filter((p) => daysUntil(p.expiry) <= 120).sort((a, b) => a.expiry.localeCompare(b.expiry))
  const brgyUnits = products.reduce((a, p) => a + p.stock[selected], 0)
  const available = products.filter((p) => p.stock[selected] > 0).length

  return (
    <>
      <PageHero eyebrow="Stock map" title={<>Which barangay has <em>your medicine?</em></>}>
        <p>Live-style view of medicine stock across the 7 barangay health stations. Tap a barangay to see what's running low.</p>
      </PageHero>

      <section className="section pt-0">
        <div className="container avail-grid">
          <div className="card map-card" data-reveal>
            <div className="card-head">
              <h2>Stock by barangay</h2>
              <label className="select select-sm">
                <Icon name="pill" size={16} />
                <select value={med} onChange={(e) => setMed(e.target.value)} aria-label="Show one medicine">
                  <option value="all">All medicines</option>
                  {products.map((p) => <option key={p.id} value={p.id}>{p.name} {p.strength !== '—' ? p.strength : ''}</option>)}
                </select>
              </label>
            </div>
            <div className="map" role="group" aria-label="Schematic map of barangays">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="map-roads" aria-hidden="true">
                <path d="M0 52 C30 46 60 58 100 44" /><path d="M48 0 C50 30 56 60 52 100" /><path d="M10 90 C40 70 70 70 96 20" />
              </svg>
              {barangays.map((b) => {
                const v = bubbleValue(b.id)
                const size = 34 + (v / bubbleMax) * 46
                const lvl = med === 'all' ? 'ok' : stockLevel(v, b.id)
                return (
                  <button
                    key={b.id}
                    className={`bubble lvl-${lvl} ${selected === b.id ? 'is-selected' : ''}`}
                    style={{ left: `${b.x}%`, top: `${b.y}%`, width: size, height: size }}
                    onClick={() => setSelected(b.id)}
                    aria-pressed={selected === b.id}
                    aria-label={`${b.name}: ${v} units`}
                  >
                    <span className="bubble-num">{v === 0 ? '0' : v > 999 ? (v / 1000).toFixed(1) + 'k' : v}</span>
                    <span className="bubble-name">{b.name.replace(/ \(.*\)/, '')}</span>
                  </button>
                )
              })}
            </div>
            <p className="muted small">Schematic map, not to scale. Bubble size shows units in stock{med !== 'all' ? ` of ${productById[med].name}` : ''}.</p>
          </div>

          <aside className="card brgy-panel" data-reveal style={{ transitionDelay: '80ms' }}>
            <span className="eyebrow">Selected barangay</span>
            <h2>{brgy.name}</h2>
            <div className="mini-stats">
              <div><strong>{brgyUnits.toLocaleString()}</strong><span>units</span></div>
              <div><strong>{available}/{products.length}</strong><span>items available</span></div>
              <div><strong className={out.length ? 'text-danger' : ''}>{out.length}</strong><span>out of stock</span></div>
            </div>
            <h3>Out of stock</h3>
            {out.length ? (
              <ul className="alert-list">{out.map((p) => <li key={p.id}><span className="dot dot-out" />{p.name} <small>{p.strength !== '—' && p.strength}</small></li>)}</ul>
            ) : <p className="muted">Nothing is out of stock. 🎉</p>}
            <h3>Running low</h3>
            {low.length ? (
              <ul className="alert-list">{low.map((p) => <li key={p.id}><span className="dot dot-low" />{p.name} <small>{p.stock[selected]} left</small></li>)}</ul>
            ) : <p className="muted">No low-stock items.</p>}
            <Link to="/shop" className="btn btn-primary btn-block">Reserve medicine <Icon name="arrow" size={18} /></Link>
          </aside>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Heatmap</span>
            <h2>Units in stock, by category and barangay</h2>
            <p className="muted">Darker means more stock. Red cells mean the whole category is out.</p>
          </div>
          <p className="swipe-hint">Swipe the table sideways to see all barangays →</p>
          <div className="heat-wrap" data-reveal>
            <table className="heat">
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  {barangays.map((b) => (
                    <th key={b.id} scope="col" className={selected === b.id ? 'is-selected' : ''}>
                      <button onClick={() => setSelected(b.id)}>{b.name.replace(/ \(.*\)/, '')}</button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map((row) => (
                  <tr key={row.cat.id}>
                    <th scope="row"><i style={{ background: row.cat.color }} />{row.cat.name}</th>
                    {row.cells.map((v, i) => (
                      <td key={i} style={{ background: shade(v, matrixMax), color: ink(v, matrixMax) }} className={selected === barangays[i].id ? 'is-selected' : ''}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="heat-legend" aria-hidden="true">
            <span>Fewer</span>
            {scale.map((c) => <i key={c} style={{ background: c }} />)}
            <span>More</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Expiry watch</span>
            <h2>Expiring in the next 4 months</h2>
          </div>
          {expiring.length ? (
            <div className="expiry-list" data-reveal>
              {expiring.map((p) => {
                const d = daysUntil(p.expiry)
                return (
                  <div key={p.id} className="expiry-item">
                    <div>
                      <strong>{p.name}</strong>
                      <span>{p.strength !== '—' ? p.strength : p.form}</span>
                    </div>
                    <div className="expiry-right">
                      <span className={`tag ${d <= 60 ? 'tag-danger' : 'tag-warn'}`}>{d} days</span>
                      <small>{formatDate(p.expiry)}</small>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : <p className="muted">Nothing expires soon.</p>}
        </div>
      </section>
    </>
  )
}
