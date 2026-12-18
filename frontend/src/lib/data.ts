import productsJson from '../data/products.json'
import metaJson from '../data/barangays.json'

export type Product = {
  id: string
  slug: string
  name: string
  strength: string
  form: string
  shape: 'blister' | 'bottle' | 'dropper' | 'box' | 'sachet' | 'kit' | 'tube' | 'device'
  category: string
  price: number
  pack: string
  rx: boolean
  freeProgram: boolean
  description: string
  rating: number
  reviews: number
  expiry: string
  stock: Record<string, number>
  isNew: boolean
}

export type Barangay = { id: string; name: string; x: number; y: number }
export type Category = { id: string; name: string; color: string }

export const products = productsJson as Product[]
export const barangays = metaJson.barangays as Barangay[]
export const categories = metaJson.categories as Category[]
export const TODAY = new Date(metaJson.generated + 'T00:00:00')

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<string, Category>
export const barangayById = Object.fromEntries(barangays.map((b) => [b.id, b])) as Record<string, Barangay>
export const productById = Object.fromEntries(products.map((p) => [p.id, p])) as Record<string, Product>

export const peso = (n: number) =>
  '₱' + n.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export const totalStock = (p: Product) => Object.values(p.stock).reduce((a, b) => a + b, 0)

export const stockAt = (p: Product, brgy: string) => (brgy === 'all' ? totalStock(p) : p.stock[brgy] ?? 0)

export type StockLevel = 'out' | 'low' | 'ok'
export const stockLevel = (qty: number, brgy: string): StockLevel => {
  const low = brgy === 'all' ? 40 : 15
  if (qty === 0) return 'out'
  if (qty <= low) return 'low'
  return 'ok'
}

export const daysUntil = (iso: string) =>
  Math.round((new Date(iso + 'T00:00:00').getTime() - TODAY.getTime()) / 86400000)

export const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })
