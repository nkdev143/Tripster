import { useMemo, useState } from 'react'
import HotelCard from '../components/HotelCard.jsx'
import { hotels } from '../data/hotels.js'

export default function Hotels() {
  const [query, setQuery] = useState('')
  const [minStars, setMinStars] = useState(0)
  const [maxPrice, setMaxPrice] = useState(500)

  const filtered = useMemo(() => {
    return hotels.filter((h) =>
      (h.name + h.city).toLowerCase().includes(query.toLowerCase()) &&
      h.stars >= minStars &&
      h.price <= maxPrice
    )
  }, [query, minStars, maxPrice])

  return (
    <div className="hotels-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Handpicked stays</span>
          <h1>Hotels</h1>
          <p>From boutique riads to overwater villas — find a stay that matches the trip.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="hotel-filters card">
            <input
              type="text" placeholder="Search hotel or city..."
              value={query} onChange={(e) => setQuery(e.target.value)}
              className="filter-input"
            />
            <div className="filter-group">
              <label>Min Stars</label>
              <div className="chip-group">
                {[0, 3, 4, 5].map((s) => (
                  <button key={s} className={`chip ${minStars === s ? 'active' : ''}`} onClick={() => setMinStars(s)}>
                    {s === 0 ? 'Any' : `${s}★+`}
                  </button>
                ))}
              </div>
            </div>
            <div className="filter-group">
              <label>Max ${maxPrice}/night</label>
              <input type="range" min="80" max="500" step="10" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="range-input" />
            </div>
          </div>

          <div className="grid grid-3" style={{ marginTop: 34 }}>
            {filtered.map((h) => <HotelCard key={h.id} hotel={h} />)}
          </div>
          {filtered.length === 0 && <p className="no-results">No hotels match your filters right now.</p>}
        </div>
      </section>

      <style>{`
        .hotel-filters { padding: 22px 26px; display: flex; align-items: center; gap: 26px; flex-wrap: wrap; }
        .filter-input { padding: 11px 16px; border-radius: var(--radius-sm); border: 1px solid var(--line); background: var(--bg-alt); color: var(--text); font-size: 14px; flex: 1; min-width: 200px; }
        .filter-group { display: flex; align-items: center; gap: 12px; }
        .filter-group label { font-size: 12.5px; font-weight: 600; color: var(--text-muted); white-space: nowrap; }
        .chip-group { display: flex; gap: 6px; }
        .chip { padding: 7px 12px; border-radius: 999px; border: 1px solid var(--line); background: var(--bg-alt); font-size: 12px; font-weight: 600; color: var(--text-muted); }
        .chip.active { background: var(--coral-500); border-color: var(--coral-500); color: #fff; }
        .range-input { width: 150px; accent-color: var(--coral-500); }
        .no-results { text-align: center; color: var(--text-muted); margin-top: 40px; }
      `}</style>
    </div>
  )
}
