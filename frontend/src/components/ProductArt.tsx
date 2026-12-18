import type { Product } from '../lib/data'
import { categoryById } from '../lib/data'

// Illustrated packshots drawn in SVG, so the dummy shop has consistent,
// crisp product images with zero image downloads.
export default function ProductArt({ p, className }: { p: Product; className?: string }) {
  const c = categoryById[p.category]?.color ?? '#3C8DDB'
  const label = p.name.length > 14 ? p.name.split(' ')[0] : p.name
  const sub = p.strength === '—' ? p.form : p.strength
  const id = p.id

  return (
    <svg viewBox="0 0 200 160" className={className} role="img" aria-label={`${p.name} ${p.strength}`}>
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c} stopOpacity=".14" />
          <stop offset="1" stopColor={c} stopOpacity=".05" />
        </linearGradient>
        <linearGradient id={`sh-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".4" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="200" height="160" fill={`url(#bg-${id})`} />
      <circle cx="168" cy="22" r="40" fill={c} opacity=".08" />
      <ellipse cx="100" cy="140" rx="62" ry="7" fill="#0f2740" opacity=".10" />
      {shape(p.shape, c, id, label, sub)}
    </svg>
  )
}

function Label({ x, y, w, label, sub, c }: { x: number; y: number; w: number; label: string; sub: string; c: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="34" rx="5" fill="#fff" />
      <rect x={x} y={y} width="5" height="34" rx="2" fill={c} />
      <text x={x + w / 2 + 2} y={y + 15} textAnchor="middle" fontSize={label.length > 9 ? 9 : 10.5} fontWeight="700" fill="#10233a" fontFamily="Plus Jakarta Sans Variable, sans-serif">{label}</text>
      <text x={x + w / 2 + 2} y={y + 27} textAnchor="middle" fontSize="8" fill="#5b6b7d" fontFamily="Plus Jakarta Sans Variable, sans-serif">{sub}</text>
    </g>
  )
}

function shape(kind: Product['shape'], c: string, id: string, label: string, sub: string) {
  switch (kind) {
    case 'blister':
      return (
        <g>
          <rect x="58" y="30" width="96" height="104" rx="10" fill={c} transform="rotate(8 106 82)" opacity=".35" />
          <rect x="46" y="26" width="100" height="108" rx="10" fill="#e9eef3" stroke="#c9d3dd" />
          {[0, 1].map((col) =>
            [0, 1, 2, 3].map((row) => (
              <g key={`${col}${row}`}>
                <ellipse cx={72 + col * 48} cy={42 + row * 24} rx="15" ry="8" fill="#fff" stroke="#cdd6df" />
                <ellipse cx={72 + col * 48} cy={42 + row * 24} rx="10" ry="5" fill={c} opacity=".85" />
              </g>
            )),
          )}
          <rect x="46" y="26" width="100" height="108" rx="10" fill={`url(#sh-${id})`} />
          <Label x={52} y={104} w={88} label={label} sub={sub} c={c} />
        </g>
      )
    case 'bottle':
      return (
        <g>
          <rect x="82" y="20" width="36" height="18" rx="4" fill="#24384f" />
          <rect x="86" y="36" width="28" height="10" fill="#d7e0e8" />
          <path d="M70 58 q0-12 14-12 h32 q14 0 14 12 v68 q0 10-10 10 h-40 q-10 0-10-10z" fill={c} opacity=".9" />
          <path d="M70 58 q0-12 14-12 h32 q14 0 14 12 v68 q0 10-10 10 h-40 q-10 0-10-10z" fill={`url(#sh-${id})`} />
          <Label x={66} y={76} w={68} label={label} sub={sub} c={c} />
        </g>
      )
    case 'dropper':
      return (
        <g>
          <path d="M92 12 q8 -6 16 0 v18 h-16z" fill="#24384f" />
          <rect x="86" y="30" width="28" height="12" rx="3" fill="#d7e0e8" />
          <rect x="72" y="42" width="56" height="94" rx="12" fill={c} opacity=".88" />
          <rect x="72" y="42" width="56" height="94" rx="12" fill={`url(#sh-${id})`} />
          <Label x={68} y={78} w={64} label={label} sub={sub} c={c} />
        </g>
      )
    case 'tube':
      return (
        <g transform="rotate(-14 100 84)">
          <rect x="40" y="62" width="112" height="44" rx="8" fill="#fff" stroke="#d2dbe4" />
          <rect x="40" y="62" width="30" height="44" rx="8" fill={c} />
          <rect x="152" y="72" width="16" height="24" rx="3" fill="#24384f" />
          <path d="M34 62 h8 v44 h-8 l-4 -4 v-36z" fill="#c9d3dd" />
          <text x="112" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#10233a" fontFamily="Plus Jakarta Sans Variable, sans-serif">{label}</text>
          <text x="112" y="95" textAnchor="middle" fontSize="8" fill="#5b6b7d" fontFamily="Plus Jakarta Sans Variable, sans-serif">{sub}</text>
        </g>
      )
    case 'sachet':
      return (
        <g>
          <rect x="66" y="22" width="68" height="112" rx="4" fill={c} opacity=".9" transform="rotate(-6 100 78)" />
          <rect x="66" y="22" width="68" height="112" rx="4" fill={`url(#sh-${id})`} transform="rotate(-6 100 78)" />
          <path d="M66 30 h68" stroke="#fff" strokeDasharray="3 3" transform="rotate(-6 100 78)" />
          <g transform="rotate(-6 100 78)"><Label x={70} y={70} w={60} label={label.split(' ')[0]} sub={sub} c="#24384f" /></g>
        </g>
      )
    case 'kit':
      return (
        <g>
          <rect x="84" y="26" width="32" height="14" rx="6" fill="none" stroke="#24384f" strokeWidth="6" />
          <rect x="44" y="38" width="112" height="94" rx="14" fill={c} />
          <rect x="44" y="38" width="112" height="94" rx="14" fill={`url(#sh-${id})`} />
          <rect x="90" y="58" width="20" height="54" rx="3" fill="#fff" />
          <rect x="73" y="75" width="54" height="20" rx="3" fill="#fff" />
        </g>
      )
    case 'device':
      return (
        <g transform="rotate(-24 100 80)">
          <rect x="88" y="16" width="26" height="110" rx="13" fill="#fff" stroke="#d2dbe4" />
          <rect x="93" y="30" width="16" height="26" rx="3" fill="#10233a" />
          <text x="101" y="47" textAnchor="middle" fontSize="8" fill="#6ee7c8" fontFamily="monospace">36.6</text>
          <circle cx="101" cy="72" r="5" fill={c} />
          <rect x="97" y="112" width="8" height="30" rx="4" fill="#b8c3cf" />
        </g>
      )
    default:
      return (
        <g>
          <path d="M60 46 l40 -16 l40 16 v76 l-40 16 l-40 -16z" fill={c} opacity=".9" />
          <path d="M100 30 l40 16 l-40 16 l-40 -16z" fill="#fff" opacity=".35" />
          <path d="M100 62 v76" stroke="#fff" opacity=".35" />
          <Label x={62} y={80} w={76} label={label} sub={sub} c="#24384f" />
        </g>
      )
  }
}
