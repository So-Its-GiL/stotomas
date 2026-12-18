import type { ReactNode } from 'react'

export default function PageHero({ eyebrow, title, children, image }: { eyebrow: string; title: ReactNode; children?: ReactNode; image?: string }) {
  return (
    <section className={`page-hero ${image ? 'has-image' : ''}`}>
      {image && <img className="page-hero-img" src={image} alt="" />}
      <div className="container page-hero-inner">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {children && <div className="page-hero-text">{children}</div>}
      </div>
    </section>
  )
}
