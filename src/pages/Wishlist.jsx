import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext.jsx'

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist()

  const share = () => {
    if (navigator.share) {
      navigator.share({ title: 'My Tripster Wishlist', text: `Check out my ${items.length} saved trips on Tripster!` }).catch(() => {})
    } else {
      alert('Sharing link copied (demo) — connect a share API to enable this for real.')
    }
  }

  return (
    <div className="wishlist-page">
      <section className="page-hero">
        <div className="container wl-hero">
          <div>
            <span className="eyebrow">Saved for later</span>
            <h1>My Wishlist</h1>
          </div>
          {items.length > 0 && <button className="btn btn-outline wl-share" onClick={share}>Share Wishlist ↗</button>}
        </div>
      </section>

      <section className="section">
        <div className="container">
          {items.length === 0 ? (
            <div className="empty-state card">
              <p>You haven\u2026t saved anything yet.</p>
              <Link to="/destinations" className="btn btn-primary">Explore Destinations</Link>
            </div>
          ) : (
            <div className="grid grid-3">
              {items.map((item) => (
                <div key={item.id} className="wl-card card">
                  <img src={item.image} alt={item.city || item.title} />
                  <div className="wl-body">
                    <h4>{item.city || item.title}</h4>
                    <p>{item.country || item.destination}</p>
                    <div className="wl-actions">
                      <Link
                        to={item.kind === 'package' ? `/packages/${item.id}` : `/destinations?q=${item.city}`}
                        className="btn btn-sm btn-primary"
                      >
                        View
                      </Link>
                      <button className="btn btn-sm btn-outline" onClick={() => removeFromWishlist(item.id)}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <style>{`
        .wl-hero { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }
        .wl-share { color: #fff; border-color: rgba(255,255,255,0.4); }
        .empty-state { padding: 60px; text-align: center; display: flex; flex-direction: column; gap: 18px; align-items: center; color: var(--text-muted); }
        .wl-card { display: flex; flex-direction: column; }
        .wl-card img { height: 170px; object-fit: cover; }
        .wl-body { padding: 18px 20px; }
        .wl-body h4 { font-size: 17px; margin-bottom: 4px; }
        .wl-body p { font-size: 13px; color: var(--text-muted); margin-bottom: 16px; }
        .wl-actions { display: flex; gap: 10px; }
      `}</style>
    </div>
  )
}
