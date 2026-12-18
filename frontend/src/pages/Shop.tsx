import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import { barangays, categories, products, stockAt, type Product } from '../lib/data'

const PAGE = 12
type Sort = 'popular' | 'price-asc' | 'price-desc' | 'name' | 'stock'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? 'all'
  const [brgy, setBrgy] = useState('all')
  const [sort, setSort] = useState<Sort>('popular')
  const [inStock, setInStock] = useState(false)
  const [freeOnly, setFreeOnly] = useState(false)
  const [otcOnly, setOtcOnly] = useState(false)
  const [limit, setLimit] = useState(PAGE)
  const [open, setOpen] = useState<Product | null>(null)

  const setParam = (k: string, v: string) => {
    const next = new URLSearchParams(params)
    if (!v || v === 'all') next.delete(k)
    else next.set(k, v)
    setParams(next, { replace: true })
    setLimit(PAGE)
  }

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const out = products.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false
      if (needle && !`${p.name} ${p.strength} ${p.form} ${p.description}`.toLowerCase().includes(needle)) return false
      if (inStock && stockAt(p, brgy) === 0) return false
      if (freeOnly && !p.freeProgram) return false
      if (otcOnly && p.rx) return false
      return true
    })
    const by: Record<Sort, (a: Product, b: Product) => number> = {
      popular: (a, b) => b.reviews - a.reviews,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name),
      stock: (a, b) => stockAt(b, brgy) - stockAt(a, brgy),
    }
    return out.sort(by[sort])
  }, [q, cat, brgy, sort, inStock, freeOnly, otcOnly])

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: products.length }
    products.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1))
    return c
  }, [])

  const activeFilters = [inStock, freeOnly, otcOnly].filter(Boolean).length + (q ? 1 : 0) + (cat !== 'all' ? 1 : 0) + (brgy !== 'all' ? 1 : 0)
  const reset = () => {
    setParams({}, { replace: true })
    setBrgy('all'); setInStock(false); setFreeOnly(false); setOtcOnly(false); setLimit(PAGE)
  }

  return (
    <>
      <section className="shop-hero">
        <img src="/img/banner.webp" srcSet="/img/banner-800.webp 800w, /img/banner.webp 1600w" sizes="100vw" alt="" className="shop-hero-img" />
        <div className="container shop-hero-inner">
          <span className="eyebrow eyebrow-light">Medicine shop</span>
          <h1>Reserve online. Pick up at your barangay.</h1>
          <p>Prices are per piece or pack. Pay at the health center when you pick up. Prescription (Rx) items need your doctor's note.</p>
          <form className="shop-search" role="search" onSubmit={(e) => e.preventDefault()}>
            <Icon name="search" />
            <input value={q} onChange={(e) => setParam('q', e.target.value)} placeholder="Search medicine, vitamins, first aid…" aria-label="Search medicine" />
            {q && <button type="button" className="icon-btn" onClick={() => setParam('q', '')} aria-label="Clear search"><Icon name="close" size={18} /></button>}
          </form>
        </div>
      </section>

      <section className="shop-body">
        <div className="container">
          <div className="chips" role="tablist" aria-label="Categories">
            <button role="tab" aria-selected={cat === 'all'} className={`chip ${cat === 'all' ? 'is-active' : ''}`} onClick={() => setParam('cat', 'all')}>
              All <span>{counts.all}</span>
            </button>
            {categories.map((c) => (
              <button key={c.id} role="tab" aria-selected={cat === c.id} className={`chip ${cat === c.id ? 'is-active' : ''}`} onClick={() => setParam('cat', c.id)} style={{ ['--chip' as string]: c.color }}>
                <i style={{ background: c.color }} />{c.name} <span>{counts[c.id] ?? 0}</span>
              </button>
            ))}
          </div>

          <div className="toolbar">
            <div className="toolbar-left">
              <label className="select">
                <Icon name="pin" size={16} />
                <select value={brgy} onChange={(e) => { setBrgy(e.target.value); setLimit(PAGE) }} aria-label="Show stock for barangay">
                  <option value="all">All barangays</option>
                  {barangays.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </label>
              <label className="select">
                <Icon name="filter" size={16} />
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort">
                  <option value="popular">Most popular</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="stock">Most in stock</option>
                  <option value="name">Name A to Z</option>
                </select>
              </label>
            </div>
            <div className="toggles">
              <label className="toggle"><input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} /><span />In stock</label>
              <label className="toggle"><input type="checkbox" checked={freeOnly} onChange={(e) => setFreeOnly(e.target.checked)} /><span />Free program</label>
              <label className="toggle"><input type="checkbox" checked={otcOnly} onChange={(e) => setOtcOnly(e.target.checked)} /><span />No prescription</label>
            </div>
          </div>

          <div className="result-row">
            <p><strong>{list.length}</strong> {list.length === 1 ? 'item' : 'items'}{brgy !== 'all' && <> · stock shown for <strong>{barangays.find((b) => b.id === brgy)?.name}</strong></>}</p>
            {activeFilters > 0 && <button className="link-btn" onClick={reset}>Clear all filters</button>}
          </div>

          {list.length === 0 ? (
            <div className="empty">
              <Icon name="search" size={36} />
              <h3>No medicine matches that.</h3>
              <p>Try a shorter word, or clear the filters.</p>
              <button className="btn btn-primary" onClick={reset}>Clear filters</button>
            </div>
          ) : (
            <div className="product-grid">
              {list.slice(0, limit).map((p, i) => <ProductCard key={p.id} p={p} brgy={brgy} onOpen={setOpen} index={i % PAGE} />)}
            </div>
          )}

          {limit < list.length && (
            <div className="load-more">
              <p className="muted">Showing {Math.min(limit, list.length)} of {list.length}</p>
              <button className="btn btn-ghost" onClick={() => setLimit((l) => l + PAGE)}>Load more</button>
            </div>
          )}
        </div>
      </section>

      <ProductModal p={open} onClose={() => setOpen(null)} />
    </>
  )
}
