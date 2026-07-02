import { useState } from 'react'
import ReviewCard from '../components/ReviewCard.jsx'
import { reviews as initialReviews } from '../data/testimonials.js'

export default function Reviews() {
  const [reviews, setReviews] = useState(initialReviews)
  const [form, setForm] = useState({ name: '', rating: 5, text: '' })

  const overall = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
  const breakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.name || !form.text) return
    setReviews([{
      id: `r${Date.now()}`,
      name: form.name,
      avatar: `https://i.pravatar.cc/100?u=${form.name}`,
      rating: Number(form.rating),
      date: 'Just now',
      text: form.text,
    }, ...reviews])
    setForm({ name: '', rating: 5, text: '' })
  }

  return (
    <div className="reviews-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Honest feedback</span>
          <h1>Customer Reviews</h1>
        </div>
      </section>

      <section className="section">
        <div className="container reviews-layout">
          <div className="reviews-summary card">
            <h2>{overall}<span>/5</span></h2>
            <p className="skeleton-star">{'★'.repeat(Math.round(overall))}{'☆'.repeat(5 - Math.round(overall))}</p>
            <span className="review-count">{reviews.length} reviews</span>
            <div className="breakdown">
              {breakdown.map((b) => (
                <div key={b.star} className="breakdown-row">
                  <span>{b.star}★</span>
                  <div className="bar"><div style={{ width: `${(b.count / reviews.length) * 100}%` }} /></div>
                  <span>{b.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="reviews-main">
            <form onSubmit={submit} className="review-form card">
              <h4>Leave a Review</h4>
              <div className="review-form-row">
                <input placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <select value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })}>
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Star{n > 1 ? 's' : ''}</option>)}
                </select>
              </div>
              <textarea placeholder="Share your experience..." rows="3" value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} />
              <button className="btn btn-primary" type="submit">Submit Review</button>
            </form>

            <div className="review-list">
              {reviews.map((r) => <ReviewCard key={r.id} r={r} />)}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .reviews-layout { display: grid; grid-template-columns: 280px 1fr; gap: 32px; align-items: start; }
        .reviews-summary { padding: 30px; text-align: center; position: sticky; top: 100px; }
        .reviews-summary h2 { font-size: 48px; margin: 0; }
        .reviews-summary h2 span { font-size: 20px; color: var(--text-muted); }
        .review-count { display: block; font-size: 13px; color: var(--text-muted); margin: 6px 0 20px; }
        .breakdown { display: flex; flex-direction: column; gap: 8px; text-align: left; }
        .breakdown-row { display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: var(--text-muted); }
        .bar { flex: 1; height: 6px; border-radius: 999px; background: var(--bg-alt); overflow: hidden; }
        .bar div { height: 100%; background: var(--coral-500); }
        .review-form { padding: 24px; margin-bottom: 24px; }
        .review-form h4 { margin-bottom: 14px; }
        .review-form-row { display: flex; gap: 10px; margin-bottom: 10px; }
        .review-form input, .review-form select, .review-form textarea {
          padding: 11px 14px; border-radius: var(--radius-sm); border: 1px solid var(--line);
          background: var(--bg-alt); color: var(--text); font-size: 14px; width: 100%; font-family: inherit;
        }
        .review-form textarea { margin-bottom: 14px; resize: vertical; }
        .review-list { display: flex; flex-direction: column; gap: 16px; }

        @media (max-width: 900px) {
          .reviews-layout { grid-template-columns: 1fr; }
          .reviews-summary { position: static; }
        }
      `}</style>
    </div>
  )
}
