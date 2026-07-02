import { Link } from 'react-router-dom'

export default function HotelCard({ hotel }) {
  return (
    <div className="hotel-card card">
      <div className="hotel-image">
        <img src={hotel.image} alt={hotel.name} loading="lazy" />
        <span className="stamp hotel-stars">{'★'.repeat(hotel.stars)}</span>
      </div>
      <div className="hotel-body">
        <div className="hotel-top">
          <h4>{hotel.name}</h4>
          <span className="rating">★ {hotel.rating}</span>
        </div>
        <p className="hotel-city">{hotel.city} · <em>{hotel.reviews} reviews</em></p>
        <p className="hotel-desc">{hotel.desc}</p>
        <div className="hotel-amenities">
          {hotel.amenities.slice(0, 3).map((a) => <span key={a} className="pill">{a}</span>)}
        </div>
        <div className="flight-divider" />
        <div className="hotel-bottom">
          <span className="price"><b>${hotel.price}</b> / night</span>
          <Link to="/booking" state={{ hotel }} className="btn btn-sm btn-primary">Book Now</Link>
        </div>
      </div>

      <style>{`
        .hotel-card { display: flex; flex-direction: column; transition: transform .3s ease, box-shadow .3s ease; }
        .hotel-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-pop); }
        .hotel-image { position: relative; height: 190px; overflow: hidden; }
        .hotel-image img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
        .hotel-card:hover .hotel-image img { transform: scale(1.08); }
        .hotel-stars { position: absolute; bottom: 14px; left: 14px; background: rgba(255,255,255,0.92); color: var(--coral-600); }
        .hotel-body { padding: 18px 20px 20px; }
        .hotel-top { display: flex; justify-content: space-between; align-items: baseline; }
        .hotel-top h4 { font-size: 18px; margin: 0; }
        .rating { font-size: 13px; font-weight: 700; color: var(--coral-600); }
        .hotel-city { font-size: 12.5px; color: var(--text-muted); margin: 4px 0 10px; }
        .hotel-city em { font-style: normal; }
        .hotel-desc { font-size: 13.5px; color: var(--text-muted); line-height: 1.5; margin-bottom: 12px; }
        .hotel-amenities { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
        .hotel-bottom { display: flex; align-items: center; justify-content: space-between; }
        .price { font-size: 13px; color: var(--text-muted); }
        .price b { color: var(--text); font-size: 16px; }
      `}</style>
    </div>
  )
}
