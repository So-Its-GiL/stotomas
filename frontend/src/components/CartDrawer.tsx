import { useEffect, useState, type FormEvent } from 'react'
import { barangays, productById, peso } from '../lib/data'
import { useCart } from '../lib/cart'
import { addReservation, makeRef } from '../lib/store'
import Icon from './Icon'
import ProductArt from './ProductArt'

export default function CartDrawer() {
  const { lines, subtotal, open, setOpen, setQty, remove, clear } = useCart()
  const [step, setStep] = useState<'cart' | 'form' | 'done'>('cart')
  const [ref, setRef] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', barangay: 'poblacion' })
  const needsRx = lines.some((l) => productById[l.id].rx)

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => step === 'done' && setStep('cart'), 300)
      return () => clearTimeout(t)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, step, setOpen])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const r = makeRef('RSV')
    addReservation({ ref: r, ...form, items: lines, total: subtotal, createdAt: new Date().toISOString() })
    setRef(r)
    clear()
    setStep('done')
  }

  return (
    <>
      <div className={`drawer-scrim ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open} aria-label="Cart">
        <div className="drawer-head">
          <h2>{step === 'form' ? 'Reserve for pickup' : step === 'done' ? 'Reserved!' : 'Your cart'}</h2>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close cart"><Icon name="close" /></button>
        </div>

        {step === 'done' ? (
          <div className="drawer-done">
            <div className="done-check"><Icon name="check" size={34} /></div>
            <p>Your reservation number is</p>
            <p className="ref">{ref}</p>
            <p className="muted">Show this at the health center within 3 days to pay and pick up. This is a demo, so nothing is actually sent.</p>
            <button className="btn btn-primary btn-block" onClick={() => { setStep('cart'); setOpen(false) }}>Done</button>
          </div>
        ) : lines.length === 0 ? (
          <div className="drawer-empty">
            <Icon name="cart" size={40} />
            <p>Your cart is empty.</p>
            <button className="btn btn-ghost" onClick={() => setOpen(false)}>Keep browsing</button>
          </div>
        ) : step === 'cart' ? (
          <>
            <ul className="drawer-lines">
              {lines.map((l) => {
                const p = productById[l.id]
                return (
                  <li key={l.id}>
                    <div className="line-art"><ProductArt p={p} /></div>
                    <div className="line-info">
                      <strong>{p.name}</strong>
                      <span>{p.strength === '—' ? p.pack : `${p.strength} · ${p.pack}`}</span>
                      <div className="qty qty-sm">
                        <button onClick={() => setQty(l.id, l.qty - 1)} aria-label="Less"><Icon name="minus" size={14} /></button>
                        <span>{l.qty}</span>
                        <button onClick={() => setQty(l.id, l.qty + 1)} aria-label="More"><Icon name="plus" size={14} /></button>
                      </div>
                    </div>
                    <div className="line-right">
                      <strong>{peso(p.price * l.qty)}</strong>
                      <button className="link-btn" onClick={() => remove(l.id)}>Remove</button>
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="drawer-foot">
              {needsRx && <p className="note note-rx"><Icon name="alert" size={16} /> Some items need a prescription at pickup.</p>}
              <div className="sum-row"><span>Subtotal</span><strong>{peso(subtotal)}</strong></div>
              <p className="muted small">Pay at the health center when you pick up. No online payment.</p>
              <button className="btn btn-primary btn-block" onClick={() => setStep('form')}>Reserve for pickup <Icon name="arrow" size={18} /></button>
            </div>
          </>
        ) : (
          <form className="drawer-form" onSubmit={submit}>
            <label>Full name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Juan Dela Cruz" /></label>
            <label>Mobile number<input required inputMode="tel" pattern="[0-9 +]{10,15}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="0917 123 4567" /></label>
            <label>Pick up at
              <select value={form.barangay} onChange={(e) => setForm({ ...form, barangay: e.target.value })}>
                {barangays.map((b) => <option key={b.id} value={b.id}>{b.name} health station</option>)}
              </select>
            </label>
            <div className="sum-row"><span>Total to pay at pickup</span><strong>{peso(subtotal)}</strong></div>
            <button className="btn btn-primary btn-block" type="submit">Confirm reservation</button>
            <button className="btn btn-ghost btn-block" type="button" onClick={() => setStep('cart')}>Back to cart</button>
          </form>
        )}
      </aside>
    </>
  )
}
