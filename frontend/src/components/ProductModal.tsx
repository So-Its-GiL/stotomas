import { useEffect, useState } from 'react'
import type { Product } from '../lib/data'
import { barangays, categoryById, daysUntil, formatDate, peso, stockLevel } from '../lib/data'
import { useCart } from '../lib/cart'
import Icon from './Icon'
import ProductArt from './ProductArt'

export default function ProductModal({ p, onClose }: { p: Product | null; onClose: () => void }) {
  const { add, setOpen } = useCart()
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setQty(1)
    if (!p) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p])

  if (!p) return null
  const cat = categoryById[p.category]
  const exp = daysUntil(p.expiry)
  const max = Math.max(...Object.values(p.stock), 1)

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={p.name} onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close">
          <Icon name="close" />
        </button>
        <div className="modal-grid">
          <div className="modal-media">
            <ProductArt p={p} />
          </div>
          <div className="modal-info">
            <span className="product-cat" style={{ color: cat.color }}>{cat.name} · {p.form}</span>
            <h2>{p.name}</h2>
            <p className="modal-strength">{p.strength === '—' ? p.pack : `${p.strength} · ${p.pack}`}</p>
            <div className="modal-price">{peso(p.price)}</div>
            <p>{p.description}</p>
            <div className="modal-notes">
              {p.rx && (
                <p className="note note-rx"><Icon name="alert" size={16} /> Prescription needed. Bring your doctor's prescription when you pick up.</p>
              )}
              {p.freeProgram && (
                <p className="note note-free"><Icon name="heart" size={16} /> Free for patients enrolled in the health center's program.</p>
              )}
              <p className={`note ${exp < 90 ? 'note-warn' : ''}`}><Icon name="calendar" size={16} /> Expires {formatDate(p.expiry)}</p>
            </div>

            <div className="qty-row">
              <div className="qty">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Less"><Icon name="minus" size={16} /></button>
                <span>{qty}</span>
                <button onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="More"><Icon name="plus" size={16} /></button>
              </div>
              <button className="btn btn-primary" onClick={() => { add(p.id, qty); onClose(); setOpen(true) }}>
                <Icon name="cart" size={18} /> Add to cart · {peso(p.price * qty)}
              </button>
            </div>

            <h3 className="modal-sub">Stock per barangay</h3>
            <ul className="brgy-bars">
              {barangays.map((b) => {
                const n = p.stock[b.id]
                const lvl = stockLevel(n, b.id)
                return (
                  <li key={b.id}>
                    <span className="bb-name">{b.name}</span>
                    <span className="bb-track"><span className={`bb-fill fill-${lvl}`} style={{ width: `${(n / max) * 100}%` }} /></span>
                    <span className={`bb-num num-${lvl}`}>{n === 0 ? 'Out' : n}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
