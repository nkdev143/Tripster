import { Link } from 'react-router-dom'

export default function PackageCard({ pkg }) {
  return (
    <div className="pkg-card card">
      <div className="pkg-image">
        <img src={pkg.image} alt={pkg.title} loading="lazy" />
        {pkg.tag && <span className="stamp tilt-r pkg-tag">{pkg.tag}</span>}
      </div>
      <div className="pkg-body">
        <div className="pkg-meta">
          <span className="pill">{pkg.duration}</span>
          <span className="rating">★ {pkg.rating} <em>({pkg.reviews})</em></span>
        </div>
        
        <h4>{pkg.title}</h4>
        <p className="pkg-dest">📍 {pkg.destination}</p>
        <div className="flight-divider" />
        <div className="pkg-bottom">
          <span className="price"><b>${pkg.price}</b> / person</span>
          <Link to={`/packages/${pkg.id}`} className="btn btn-sm btn-primary">View Details</Link>
        </div>
        
      </div>

      <style>{`
        .pkg-card { display: flex; flex-direction: column; transition: transform .3s ease, box-shadow .3s ease; }
        .pkg-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-pop); }
        .pkg-image { position: relative; height: 190px; overflow: hidden; }
        .pkg-image img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
        .pkg-card:hover .pkg-image img { transform: scale(1.08); }
        .pkg-tag { position: absolute; top: 14px; right: 14px; background: #fff; }
        .pkg-body { padding: 18px 20px 20px; }
        .pkg-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
        .pkg-meta .rating { font-size: 12.5px; font-weight: 700; color: var(--coral-600); }
        .pkg-meta .rating em { font-style: normal; color: var(--text-muted); font-weight: 500; }
        .pkg-body h4 { font-size: 18px; margin-bottom: 4px; }
        .pkg-dest { font-size: 13px; color: var(--text-muted); }
        .pkg-bottom { display: flex; align-items: center; justify-content: space-between; }
        .pkg-bottom .price { font-size: 13px; color: var(--text-muted); }
        .pkg-bottom .price b { color: var(--text); font-size: 17px; }
      `}</style>
    </div>
  )
}
