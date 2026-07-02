import { useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'

export default function Dashboard() {
  const { user, logout, bookings } = useAuth()
  const { items } = useWishlist()
  const [tab, setTab] = useState('bookings')

  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="dashboard-page">
      <section className="page-hero">
        <div className="container dash-hero">
          <div className="dash-avatar">{user.name[0]?.toUpperCase()}</div>
          <div>
            <span className="eyebrow">My Account</span>
            <h1>Welcome back, {user.name}</h1>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container dash-layout">
          <aside className="dash-nav card">
            {[
              { id: 'bookings', label: '🧳 My Bookings' },
              { id: 'wishlist', label: '♥ Wishlist' },
              { id: 'profile', label: '👤 Profile' },
              { id: 'password', label: '🔒 Change Password' },
            ].map((t) => (
              <button key={t.id} className={`dash-nav-item ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
            <button className="dash-nav-item logout" onClick={logout}>⏻ Logout</button>
          </aside>

          <div className="dash-content">
            {tab === 'bookings' && (
              <div className="bookings-list">
                {bookings.map((b) => (
                  <div key={b.id} className="booking-row card">
                    <div>
                      <strong>{b.package}</strong>
                      <span className="booking-id">{b.id}</span>
                    </div>
                    <div className="booking-meta">
                      <span>{b.date}</span>
                      <span>{b.travelers} traveler{b.travelers > 1 ? 's' : ''}</span>
                    </div>
                    <span className={`status status-${b.status.toLowerCase()}`}>{b.status}</span>
                    <b className="booking-total">{b.total}</b>
                  </div>
                ))}
              </div>
            )}

            {tab === 'wishlist' && (
              <div className="dash-wishlist">
                {items.length === 0 ? (
                  <p className="empty-msg">Your wishlist is empty. <Link to="/destinations">Browse destinations →</Link></p>
                ) : (
                  <div className="grid grid-3">
                    {items.map((i) => (
                      <div key={i.id} className="card wl-mini">
                        <img src={i.image} alt={i.city || i.title} />
                        <p>{i.city || i.title}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'profile' && (
              <form className="card profile-form" onSubmit={(e) => e.preventDefault()}>
                <h4>Profile Information</h4>
                <label>Full Name</label>
                <input defaultValue={user.name} />
                <label>Email</label>
                <input defaultValue={user.email} />
                <label>Phone</label>
                <input placeholder="+1 415 555 0148" />
                <button className="btn btn-primary">Save Changes</button>
              </form>
            )}

            {tab === 'password' && (
              <form className="card profile-form" onSubmit={(e) => e.preventDefault()}>
                <h4>Change Password</h4>
                <label>Current Password</label>
                <input type="password" />
                <label>New Password</label>
                <input type="password" />
                <label>Confirm New Password</label>
                <input type="password" />
                <button className="btn btn-primary">Update Password</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <style>{`
        .dash-hero { display: flex; align-items: center; gap: 20px; }
        .dash-avatar { width: 64px; height: 64px; border-radius: 50%; background: var(--coral-500); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 700; font-family: var(--font-display); flex-shrink: 0; }
        .dash-layout { display: grid; grid-template-columns: 240px 1fr; gap: 32px; align-items: start; }
        .dash-nav { padding: 14px; display: flex; flex-direction: column; gap: 4px; position: sticky; top: 100px; }
        .dash-nav-item { text-align: left; padding: 12px 14px; border-radius: var(--radius-sm); border: none; background: none; font-size: 14px; font-weight: 600; color: var(--text-muted); }
        .dash-nav-item.active { background: var(--bg-alt); color: var(--coral-600); }
        .dash-nav-item.logout { color: var(--coral-600); margin-top: 8px; border-top: 1px solid var(--line); border-radius: 0; padding-top: 16px; }
        .bookings-list { display: flex; flex-direction: column; gap: 14px; }
        .booking-row { display: flex; align-items: center; justify-content: space-between; padding: 20px 24px; gap: 16px; flex-wrap: wrap; }
        .booking-row strong { display: block; font-size: 15px; }
        .booking-id { font-size: 12px; color: var(--text-muted); font-family: var(--font-mono); }
        .booking-meta { display: flex; flex-direction: column; gap: 2px; font-size: 12.5px; color: var(--text-muted); }
        .status { font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 999px; }
        .status-confirmed { background: rgba(28,114,103,0.15); color: var(--teal-500); }
        .status-completed { background: rgba(142,202,230,0.25); color: var(--sky-600); }
        .booking-total { font-size: 16px; }
        .empty-msg { color: var(--text-muted); }
        .empty-msg a { color: var(--coral-600); font-weight: 600; }
        .wl-mini img { height: 120px; width: 100%; object-fit: cover; }
        .wl-mini p { padding: 12px 14px; font-weight: 600; font-size: 14px; }
        .profile-form { padding: 30px; display: flex; flex-direction: column; gap: 6px; max-width: 440px; }
        .profile-form h4 { margin-bottom: 10px; }
        .profile-form label { font-size: 13px; font-weight: 600; margin-top: 12px; }
        .profile-form input { padding: 11px 14px; border-radius: var(--radius-sm); border: 1px solid var(--line); background: var(--bg-alt); color: var(--text); }
        .profile-form button { margin-top: 20px; align-self: flex-start; }

        @media (max-width: 900px) {
          .dash-layout { grid-template-columns: 1fr; }
          .dash-nav { position: static; flex-direction: row; overflow-x: auto; }
        }
      `}</style>
    </div>
  )
}
