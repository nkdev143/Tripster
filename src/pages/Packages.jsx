import { useState, useMemo } from 'react'
import PackageCard from '../components/PackageCard.jsx'
import { packages } from '../data/packages.js'

export default function Packages() {
  const [sort, setSort] = useState('popular')

  const sorted = useMemo(() => {
    const list = [...packages]
    if (sort === 'price-low') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') list.sort((a, b) => b.price - a.price)
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)
    return list
  }, [sort])

  return (
    <div className="packages-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Fully planned, zero guesswork</span>
          <h1>Tour Packages</h1>
          <p>Itineraries, hotels, and transport already sorted   just choose your dates.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="packages-toolbar">
            <p>{packages.length} packages available</p>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="filter-input">
              <option value="popular">Sort: Most Popular</option>
              <option value="price-low">Sort: Price (Low to High)</option>
              <option value="price-high">Sort: Price (High to Low)</option>
              <option value="rating">Sort: Highest Rated</option>
            </select>
          </div>
          <div className="grid grid-3">
            {sorted.map((p) => <PackageCard key={p.id} pkg={p} />)}
          </div>
        </div>
      </section>

      <style>{`
        .packages-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; flex-wrap: wrap; gap: 14px; }
        .packages-toolbar p { color: var(--text-muted); font-size: 14px; }
        .filter-input {
          padding: 10px 16px; border-radius: 999px; border: 1px solid var(--line);
          background: var(--surface); color: var(--text); font-size: 13.5px;
        }
      `}</style>
    </div>
  )
}
