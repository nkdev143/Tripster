export default function ReviewCard({ r }) {
  return (
    <div className="review-card card">
      <div className="review-head">
        <img src={r.avatar} alt={r.name} />
        <div>
          <strong>{r.name}</strong>
          <span className="review-date">{r.date}</span>
        </div>
        <span className="review-stars">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
      </div>
      <p>{r.text}</p>

      <style>{`
        .review-card { padding: 22px; }
        .review-head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
        .review-head img { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; }
        .review-head div { flex: 1; display: flex; flex-direction: column; }
        .review-head strong { font-size: 14px; }
        .review-date { font-size: 12px; color: var(--text-muted); }
        .review-stars { color: var(--coral-500); font-size: 13px; }
        .review-card p { font-size: 14px; color: var(--text-muted); line-height: 1.6; }
      `}</style>
    </div>
  )
}
