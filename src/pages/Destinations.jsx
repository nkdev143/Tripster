import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import DestinationCard from '../components/DestinationCard.jsx'
import { destinations, countries, categories } from '../data/destinations.js'

export default function Destinations() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [country, setCountry] = useState('All')
  const [category, setCategory] = useState('All')
  const [budget, setBudget] = useState(2200)
  const [duration, setDuration] = useState('All')

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      const matchQuery = (d.city + d.country).toLowerCase().includes(query.toLowerCase())
      const matchCountry = country === 'All' || d.country === country
      const matchCat = category === 'All' || d.type === category
      const matchBudget = d.price <= budget
      const matchDuration = duration === 'All' || d.duration === duration
      return matchQuery && matchCountry && matchCat && matchBudget && matchDuration
    })
  }, [query, country, category, budget, duration])

  const durations = [...new Set(destinations.map((d) => d.duration))]

  return (
    <div className="dest-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">64 countries, endless routes</span>
          <h1>Find your next destination</h1>
          <p>Filter by country, budget, trip length or travel style to discover the right fit.</p>
        </div>
      </section>

      <section className="section">
        <div className="container dest-layout">
          <aside className="filters card">
            <h4>Search</h4>
            <input
              type="text"
              placeholder="City or country..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="filter-input"
            />

            <h4>Country</h4>
            <select value={country} onChange={(e) => setCountry(e.target.value)} className="filter-input">
              <option>All</option>
              {countries.map((c) => <option key={c}>{c}</option>)}
            </select>

            <h4>Travel Style</h4>
            <div className="chip-group">
              <button className={`chip ${category === 'All' ? 'active' : ''}`} onClick={() => setCategory('All')}>All</button>
              {categories.map((c) => (
                <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>{c}</button>
              ))}
            </div>

            <h4>Duration</h4>
            <select value={duration} onChange={(e) => setDuration(e.target.value)} className="filter-input">
              <option>All</option>
              {durations.map((d) => <option key={d}>{d}</option>)}
            </select>

            <h4>Max Budget: <span className="stamp coral">${budget}</span></h4>
            <input
              type="range" min="500" max="2200" step="50"
              value={budget} onChange={(e) => setBudget(Number(e.target.value))}
              className="range-input"
            />
          </aside>

          <div className="dest-results">
            <div className="results-head">
              <p>{filtered.length} destination{filtered.length !== 1 ? 's' : ''} found</p>
            </div>
            {filtered.length > 0 ? (
              <div className="grid grid-3">
                {filtered.map((d) => <DestinationCard key={d.id} destination={d} />)}
              </div>
            ) : (
              <div className="empty-state card">
                <p>No destinations match those filters yet. Try widening your budget or clearing a filter.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive map (illustrative) */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">See it on the map</span>
            <h2>Explore destinations globally</h2>
          </div>
          <div className="map-wrap card">
            <svg viewBox="0 0 1000 460" className="world-map">
              <rect width="1000" height="460" fill="var(--bg-alt)" />
              <path d="M60 210 q150 -90 300 -40 t300 10 q120 -30 240 40 v40 q-180 60 -360 20 t-330 10 q-100 20 -150 -30z"
                fill="var(--sky-400)" opacity="0.35" />
              {destinations.map((d, i) => {
                const x = 80 + (i * 115) % 860
                const y = 120 + ((i * 73) % 220)
                return (
                  <g key={d.id} className="map-pin">
                    <circle cx={x} cy={y} r="7" fill="var(--coral-500)" />
                    <circle cx={x} cy={y} r="14" fill="var(--coral-500)" opacity="0.25" />
                    <text x={x} y={y - 16} textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fill="var(--text)">{d.city}</text>
                  </g>
                )
              })}
            </svg>
          </div>
        </div>
      </section>

      {/* Photo gallery */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">A visual taste</span>
            <h2>Destination Gallery</h2>
          </div>
          <div className="mini-gallery">
            {destinations.map((d) => (
              <img key={d.id} src={d.image} alt={d.city} loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .dest-layout { display: grid; grid-template-columns: 280px 1fr; gap: 36px; align-items: start; }
        .filters { padding: 26px; position: sticky; top: 100px; }
        .filters h4 { font-size: 13px; text-transform: uppercase; letter-spacing: .05em; margin: 20px 0 10px; color: var(--text-muted); }
        .filters h4:first-child { margin-top: 0; }
        .filter-input {
          width: 100%; padding: 11px 14px; border-radius: var(--radius-sm);
          border: 1px solid var(--line); background: var(--bg-alt); color: var(--text); font-size: 14px;
        }
        .chip-group { display: flex; flex-wrap: wrap; gap: 8px; }
        .chip {
          padding: 7px 14px; border-radius: 999px; border: 1px solid var(--line);
          background: var(--bg-alt); font-size: 12.5px; font-weight: 600; color: var(--text-muted);
        }
        .chip.active { background: var(--coral-500); border-color: var(--coral-500); color: #fff; }
        .range-input { width: 100%; accent-color: var(--coral-500); }
        .results-head { margin-bottom: 20px; color: var(--text-muted); font-size: 14px; }
        .empty-state { padding: 50px; text-align: center; color: var(--text-muted); }
        .map-wrap { padding: 20px; }
        .world-map { width: 100%; height: auto; border-radius: var(--radius-md); }
        .map-pin text { font-weight: 600; }
        .mini-gallery {
          columns: 4; column-gap: 14px;
        }
        .mini-gallery img { width: 100%; margin-bottom: 14px; border-radius: var(--radius-sm); }

        @media (max-width: 980px) {
          .dest-layout { grid-template-columns: 1fr; }
          .filters { position: static; }
          .mini-gallery { columns: 2; }
        }
      `}</style>
    </div>
  )
}
