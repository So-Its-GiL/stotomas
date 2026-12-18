import type { Product } from '../lib/data'
import { categoryById, peso, stockAt, stockLevel } from '../lib/data'
import { useCart } from '../lib/cart'
import Icon from './Icon'
import ProductArt from './ProductArt'

type Props = { p: Product; brgy: string; onOpen: (p: Product) => void; index?: number }

export default function ProductCard({ p, brgy, onOpen, index = 0 }: Props) {
  const { add } = useCart()
  const qty = stockAt(p, brgy)
  const level = stockLevel(qty, brgy)
  const cat = categoryById[p.category]

  return (
    <article className="product-card" style={{ animationDelay: `${Math.min(index, 11) * 35}ms` }}>
      <button className="product-media" onClick={() => onOpen(p)} aria-label={`View ${p.name}`}>
        <ProductArt p={p} />
        <div className="product-tags">
          {p.rx && <span className="tag tag-rx">Rx</span>}
          {p.freeProgram && <span className="tag tag-free">Free program</span>}
          {p.isNew && <span className="tag tag-new">New</span>}
        </div>
      </button>
      <div className="product-body">
        <span className="product-cat" style={{ color: cat.color }}>{cat.name}</span>
        <h3 className="product-name">
          <button onClick={() => onOpen(p)}>{p.name}</button>
        </h3>
        <p className="product-meta">{p.strength === '—' ? p.form : `${p.strength} · ${p.form}`}</p>
        <div className="product-rating" aria-label={`Rated ${p.rating} out of 5`}>
          <Icon name="star" size={14} className="star" /> {p.rating} <span>({p.reviews})</span>
        </div>
        <div className="product-foot">
          <div>
            <div className="price">{peso(p.price)}</div>
            <div className="pack">{p.pack}</div>
          </div>
          <button className="add-btn" disabled={level === 'out'} onClick={() => add(p.id)} aria-label={`Add ${p.name} to cart`}>
            <Icon name="plus" size={18} />
          </button>
        </div>
        <div className={`stock-pill stock-${level}`}>
          <span className="dot" />
          {level === 'out' ? 'Out of stock' : level === 'low' ? `Low stock · ${qty} left` : `In stock · ${qty}`}
        </div>
      </div>
    </article>
  )
}
