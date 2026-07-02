import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext.jsx'

export default function DestinationCard({ destination }) {
  const { isSaved, toggleWishlist } = useWishlist()
  const saved = isSaved(destination.id)

  return (
    <div className="dest-card card">
      <div className="dest-image">
        <img src={destination.image} alt={destination.city} loading="lazy" />
        <span className="stamp coral dest-tag">{destination.type}</span>
        <button
          className={`heart-btn ${saved ? 'saved' : ''}`}
          onClick={() => toggleWishlist({ ...destination, kind: 'destination' })}
          aria-label="Save to wishlist"
        >
          {saved ? '♥' : '♡'}
        </button>
      </div>
      <div className="dest-body">
        <div className="dest-top">
          <h4>{destination.city}</h4>
          <span className="rating">★ {destination.rating}</span>
        </div>
        <p className="dest-country">{destination.country} · {destination.duration}</p>
        <p className="dest-blurb">{destination.blurb}</p>
        <div className="dest-bottom">
          <span className="price"><b>${destination.price}</b> / person</span>
          <Link to={`/destinations?q=${destination.city}`} className="btn btn-sm btn-outline">Explore</Link>
        </div>
      </div>

      <style>{`
        .dest-card { display: flex; flex-direction: column; transition: transform .3s ease, box-shadow .3s ease; }
        .dest-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-pop); }
        .dest-image { position: relative; height: 200px; overflow: hidden; }
        .dest-image img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
        .dest-card:hover .dest-image img { transform: scale(1.08); }
        .dest-tag { position: absolute; top: 14px; left: 14px; background: #fff; }
        .heart-btn {
          position: absolute; top: 12px; right: 12px;
          width: 34px; height: 34px; border-radius: 50%; border: none;
          background: rgba(255,255,255,0.9); font-size: 17px; color: var(--coral-500);
          display: flex; align-items: center; justify-content: center;
        }
        .heart-btn.saved { background: var(--coral-500); color: #fff; }
        .dest-body { padding: 18px 20px 20px; flex: 1; display: flex; flex-direction: column; }
        .dest-top { display: flex; justify-content: space-between; align-items: baseline; }
        .dest-top h4 { font-size: 19px; margin: 0; }
        .rating { font-size: 13px; font-weight: 700; color: var(--coral-600); }
        .dest-country { font-size: 12.5px; color: var(--text-muted); margin: 4px 0 10px; font-family: var(--font-mono); }
        .dest-blurb { font-size: 13.5px; color: var(--text-muted); line-height: 1.5; flex: 1; margin-bottom: 16px; }
        .dest-bottom { display: flex; align-items: center; justify-content: space-between; }
        .price { font-size: 13px; color: var(--text-muted); }
        .price b { color: var(--text); font-size: 16px; }
      `}</style>
    </div>
  )
}
