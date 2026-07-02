import { useState } from 'react'

export default function Newsletter({ variant = 'section' }) {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!email) return
    setDone(true)
    setEmail('')
    setTimeout(() => setDone(false), 3500)
  }

  return (
    <div className={`newsletter ${variant}`}>
      <div className="newsletter-copy">
        <span className="eyebrow">Stay in the loop</span>
        <h3>Get fare drops &amp; new trip ideas in your inbox</h3>
      </div>
      <form onSubmit={submit} className="newsletter-form">
        <input
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          {done ? 'Subscribed ✓' : 'Subscribe'}
        </button>
      </form>

      <style>{`
        .newsletter {
          display: flex; align-items: center; justify-content: space-between;
          gap: 24px; flex-wrap: wrap;
        }
        .newsletter.section {
          background: var(--teal-900); color: #fff;
          border-radius: var(--radius-lg);
          padding: 48px 56px;
        }
        .newsletter.section h3 { color: #fff; font-size: 26px; max-width: 420px; }
        .newsletter.footer { padding-bottom: 40px; border-bottom: 1px solid rgba(255,255,255,0.12); }
        .newsletter.footer h3 { color: #fff; font-size: 20px; }
        .newsletter-form { display: flex; gap: 10px; }
        .newsletter-form input {
          padding: 13px 18px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.3);
          background: rgba(255,255,255,0.08); color: #fff; min-width: 240px; font-size: 14px;
        }
        .newsletter-form input::placeholder { color: rgba(255,255,255,0.5); }
        .newsletter-form input:focus { outline: 2px solid var(--sky-400); }
        @media (max-width: 720px) {
          .newsletter.section { padding: 36px 26px; }
          .newsletter-form { width: 100%; }
          .newsletter-form input { flex: 1; min-width: 0; }
        }
      `}</style>
    </div>
  )
}
