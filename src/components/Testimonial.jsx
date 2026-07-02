export default function Testimonial({ t }) {
  return (
    <div className="testi-card card">
      <div className="testi-stars">{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</div>
      <p className="testi-quote">“{t.quote}”</p>
      <div className="testi-person">
        <img src={t.avatar} alt={t.name} />
        <div>
          <strong>{t.name}</strong>
          <span>{t.trip}</span>
        </div>
      </div>

      <style>{`
        .testi-card { padding: 28px; display: flex; flex-direction: column; height: 100%; }
        .testi-stars { color: var(--coral-500); letter-spacing: 2px; margin-bottom: 14px; font-size: 15px; }
        .testi-quote { font-family: var(--font-display); font-size: 17px; line-height: 1.5; flex: 1; margin-bottom: 20px; }
        .testi-person { display: flex; align-items: center; gap: 12px; }
        .testi-person img { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; }
        .testi-person div { display: flex; flex-direction: column; }
        .testi-person strong { font-size: 14px; }
        .testi-person span { font-size: 12.5px; color: var(--text-muted); }
      `}</style>
    </div>
  )
}
