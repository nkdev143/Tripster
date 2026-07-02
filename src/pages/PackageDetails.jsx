import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { getPackageById } from '../data/packages.js'
import { useWishlist } from '../context/WishlistContext.jsx'

export default function PackageDetails() {
  const { id } = useParams()
  const pkg = getPackageById(id)
  const { isSaved, toggleWishlist } = useWishlist()
  const [tab, setTab] = useState('itinerary')

  if (!pkg) return <Navigate to="/packages" replace />
  const saved = isSaved(pkg.id)

  return (
    <div className="pkg-details">
      <section className="pd-hero">
        <img src={pkg.image} alt={pkg.title} />
        <div className="pd-hero-overlay" />
        <div className="container pd-hero-content">
          <span className="stamp coral">{pkg.tag}</span>
          <h1>{pkg.title}</h1>
          <p>📍 {pkg.destination} · {pkg.duration} · ★ {pkg.rating} ({pkg.reviews} reviews)</p>
        </div>
      </section>

      <section className="section">
        <div className="container pd-layout">
          <div className="pd-main">
            <div className="pd-tabs">
              {['itinerary', 'included', 'hotel', 'transport'].map((t) => (
                <button key={t} className={`pd-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                  {t[0].toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>

            {tab === 'itinerary' && (
              <div className="itinerary-list">
                {pkg.itinerary.map((step) => (
                  <div key={step.day} className="itinerary-item">
                    <div className="itinerary-day">Day {step.day}</div>
                    <div>
                      <h4>{step.title}</h4>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'included' && (
              <div className="inc-exc-grid">
                <div className="card inc-card">
                  <h4>✅ Included</h4>
                  <ul>{pkg.included.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
                <div className="card exc-card">
                  <h4>❌ Excluded</h4>
                  <ul>{pkg.excluded.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              </div>
            )}

            {tab === 'hotel' && (
              <div className="card hotel-detail">
                <h4>{pkg.hotel.name} {'★'.repeat(pkg.hotel.stars)}</h4>
                <div className="hotel-amen">
                  {pkg.hotel.amenities.map((a) => <span key={a} className="pill">{a}</span>)}
                </div>
              </div>
            )}

            {tab === 'transport' && (
              <div className="card">
                <h4>Transport Details</h4>
                <p className="transport-text">{pkg.transport}</p>
              </div>
            )}
          </div>

          <aside className="pd-sidebar card">
            <div className="price-box">
              <span>Starting from</span>
              <h3>${pkg.price} <em>/ person</em></h3>
            </div>
            <Link to="/booking" state={{ pkg }} className="btn btn-primary btn-block">Book Now</Link>
            <button
              className={`btn btn-outline btn-block wishlist-toggle ${saved ? 'saved' : ''}`}
              onClick={() => toggleWishlist({ ...pkg, kind: 'package' })}
            >
              {saved ? '♥ Saved to Wishlist' : '♡ Add to Wishlist'}
            </button>
            <div className="flight-divider" />
            <ul className="quick-facts">
              <li><span>Duration</span><b>{pkg.duration}</b></li>
              <li><span>Rating</span><b>★ {pkg.rating}</b></li>
              <li><span>Hotel</span><b>{pkg.hotel.stars}-star</b></li>
            </ul>
          </aside>
        </div>
      </section>

      <style>{`
        .pd-hero { position: relative; height: 46vh; min-height: 340px; display: flex; align-items: flex-end; }
        .pd-hero img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
        .pd-hero-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(14,59,54,0.2), rgba(14,59,54,0.9)); }
        .pd-hero-content { position: relative; z-index: 1; color: #fff; padding-bottom: 40px; padding-top: 100px; }
        .pd-hero-content h1 { color: #fff; margin: 10px 0 6px; font-size: clamp(28px, 4vw, 44px); }
        .pd-layout { display: grid; grid-template-columns: 1fr 320px; gap: 40px; align-items: start; }
        .pd-tabs { display: flex; gap: 8px; margin-bottom: 28px; border-bottom: 1px solid var(--line); }
        .pd-tab { padding: 12px 18px; background: none; border: none; font-weight: 600; font-size: 14px; color: var(--text-muted); border-bottom: 2px solid transparent; }
        .pd-tab.active { color: var(--coral-600); border-color: var(--coral-500); }
        .itinerary-list { display: flex; flex-direction: column; gap: 4px; }
        .itinerary-item { display: flex; gap: 20px; padding: 18px 0; border-bottom: 1px dashed var(--line); }
        .itinerary-day { font-family: var(--font-mono); font-size: 12.5px; font-weight: 700; color: var(--coral-600); width: 70px; flex-shrink: 0; }
        .itinerary-item h4 { font-size: 16px; margin-bottom: 4px; }
        .itinerary-item p { font-size: 14px; color: var(--text-muted); }
        .inc-exc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .inc-card, .exc-card { padding: 24px; }
        .inc-card h4, .exc-card h4 { margin-bottom: 14px; font-size: 15px; }
        .inc-card ul, .exc-card ul { display: flex; flex-direction: column; gap: 10px; }
        .inc-card li, .exc-card li { font-size: 14px; color: var(--text-muted); padding-left: 4px; }
        .hotel-detail { padding: 26px; }
        .hotel-amen { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
        .transport-text { color: var(--text-muted); font-size: 14.5px; line-height: 1.6; }
        .pd-sidebar { padding: 26px; position: sticky; top: 100px; }
        .price-box { margin-bottom: 18px; }
        .price-box span { font-size: 12.5px; color: var(--text-muted); text-transform: uppercase; letter-spacing: .05em; }
        .price-box h3 { font-size: 30px; margin: 4px 0 0; }
        .price-box h3 em { font-style: normal; font-size: 14px; color: var(--text-muted); }
        .wishlist-toggle { margin-top: 10px; }
        .wishlist-toggle.saved { color: var(--coral-600); border-color: var(--coral-500); }
        .quick-facts { display: flex; flex-direction: column; gap: 10px; }
        .quick-facts li { display: flex; justify-content: space-between; font-size: 13.5px; }
        .quick-facts span { color: var(--text-muted); }

        @media (max-width: 900px) {
          .pd-layout { grid-template-columns: 1fr; }
          .pd-sidebar { position: static; }
          .inc-exc-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}
