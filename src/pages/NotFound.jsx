import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="notfound-page">
      <span className="stamp coral">Off the map</span>
      <h1>404</h1>
      <p>Looks like this trail doesn\u2019t exist. Let\u2019s get you back on route.</p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>

      <style>{`
        .notfound-page {
          min-height: 90vh; display: flex; flex-direction: column; align-items: center; justify-content: center;
          text-align: center; padding: 120px 20px 60px; gap: 14px;
        }
        .notfound-page h1 { font-size: 96px; margin: 0; }
        .notfound-page p { color: var(--text-muted); max-width: 360px; margin-bottom: 10px; }
      `}</style>
    </div>
  )
}
