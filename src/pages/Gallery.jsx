import { useState } from 'react'
import { destinations } from '../data/destinations.js'
import { hotels } from '../data/hotels.js'

const photos = [
  ...destinations.map((d) => ({ id: d.id, src: d.image, cat: d.type, title: d.city })),
  ...hotels.map((h) => ({ id: h.id, src: h.image, cat: 'Hotels', title: h.name })),
]

const cats = ['All', ...new Set(photos.map((p) => p.cat))]

export default function Gallery() {
  const [cat, setCat] = useState('All')
  const [active, setActive] = useState(null)

  const shown = cat === 'All' ? photos : photos.filter((p) => p.cat === cat)

  return (
    <div className="gallery-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">A picture says it all</span>
          <h1>Gallery</h1>
          <p>Photos and moments from destinations, hotels and trips across the globe.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gallery-cats">
            {cats.map((c) => (
              <button key={c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>

          <div className="gallery-grid">
            {shown.map((p) => (
              <button key={p.id + p.cat} className="gallery-item" onClick={() => setActive(p)}>
                <img src={p.src} alt={p.title} loading="lazy" />
                <span className="gallery-caption">{p.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <button className="lightbox-close" onClick={() => setActive(null)}>✕</button>
          <img src={active.src} alt={active.title} onClick={(e) => e.stopPropagation()} />
          <p>{active.title}</p>
        </div>
      )}

      <style>{`
        .gallery-cats { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 30px; }
        .chip { padding: 8px 16px; border-radius: 999px; border: 1px solid var(--line); background: var(--bg-alt); font-size: 13px; font-weight: 600; color: var(--text-muted); }
        .chip.active { background: var(--coral-500); border-color: var(--coral-500); color: #fff; }
        .gallery-grid { columns: 4; column-gap: 14px; }
        .gallery-item { display: block; width: 100%; margin-bottom: 14px; border: none; padding: 0; position: relative; border-radius: var(--radius-sm); overflow: hidden; break-inside: avoid; }
        .gallery-item img { width: 100%; display: block; transition: transform .4s ease; }
        .gallery-item:hover img { transform: scale(1.06); }
        .gallery-caption {
          position: absolute; bottom: 0; left: 0; right: 0; padding: 10px 12px;
          background: linear-gradient(0deg, rgba(0,0,0,0.65), transparent);
          color: #fff; font-size: 12.5px; text-align: left; opacity: 0; transition: opacity .3s ease;
        }
        .gallery-item:hover .gallery-caption { opacity: 1; }
        .lightbox {
          position: fixed; inset: 0; background: rgba(10,20,18,0.92); z-index: 200;
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 30px;
        }
        .lightbox img { max-width: min(900px, 90vw); max-height: 78vh; border-radius: var(--radius-md); object-fit: contain; }
        .lightbox p { color: #fff; font-family: var(--font-display); font-size: 18px; }
        .lightbox-close { position: absolute; top: 24px; right: 28px; background: rgba(255,255,255,0.12); color: #fff; border: none; width: 40px; height: 40px; border-radius: 50%; font-size: 16px; }
        @media (max-width: 980px) { .gallery-grid { columns: 3; } }
        @media (max-width: 640px) { .gallery-grid { columns: 2; } }
      `}</style>
    </div>
  )
}
