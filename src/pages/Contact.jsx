import { useState } from 'react'

const weatherMock = [
  { city: 'Santorini', icon: '☀️', temp: '27°C' },
  { city: 'Kyoto', icon: '⛅', temp: '19°C' },
  { city: 'Bali', icon: '🌦️', temp: '30°C' },
  { city: 'Interlaken', icon: '❄️', temp: '4°C' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">We\u2019d love to hear from you</span>
          <h1>Contact Us</h1>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <form onSubmit={submit} className="contact-form card">
            <h4>Send a message</h4>
            <div className="cf-row">
              <input required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input required type="email" placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <input required placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            <textarea required rows="5" placeholder="Your message..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <button className="btn btn-primary" type="submit">{sent ? 'Message Sent ✓' : 'Send Message'}</button>
          </form>

          <div className="contact-side">
            <div className="card contact-info">
              <div className="ci-row"><span>📍</span><div><strong>Office</strong><p>221B Voyager Lane, San Francisco, CA</p></div></div>
              <div className="ci-row"><span>📞</span><div><strong>Phone</strong><p>+1 (415) 555-0148</p></div></div>
              <div className="ci-row"><span>✉️</span><div><strong>Email</strong><p>hello@tripster.travel</p></div></div>
              <div className="ci-row"><span>🕐</span><div><strong>Hours</strong><p>Mon–Sat, 9am–7pm</p></div></div>
            </div>

            <div className="card weather-widget">
              <h4>Weather Snapshot</h4>
              <div className="weather-list">
                {weatherMock.map((w) => (
                  <div key={w.city} className="weather-item">
                    <span className="w-icon">{w.icon}</span>
                    <span className="w-city">{w.city}</span>
                    <span className="w-temp">{w.temp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="map-embed card">
            <iframe
              title="Tripster Office Location"
              src="https://www.google.com/maps?q=San+Francisco&output=embed"
              width="100%" height="380" style={{ border: 0 }} loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Live chat & WhatsApp are now available site-wide via the floating buttons */}

      <style>{`
        .contact-layout { display: grid; grid-template-columns: 1.4fr 1fr; gap: 32px; align-items: start; }
        .contact-form { padding: 30px; display: flex; flex-direction: column; gap: 14px; }
        .contact-form h4 { margin-bottom: 4px; }
        .cf-row { display: flex; gap: 14px; }
        .contact-form input, .contact-form textarea {
          padding: 12px 14px; border-radius: var(--radius-sm); border: 1px solid var(--line);
          background: var(--bg-alt); color: var(--text); font-size: 14px; font-family: inherit; width: 100%;
        }
        .contact-form button { align-self: flex-start; }
        .contact-side { display: flex; flex-direction: column; gap: 24px; }
        .contact-info { padding: 26px; display: flex; flex-direction: column; gap: 18px; }
        .ci-row { display: flex; gap: 14px; align-items: flex-start; }
        .ci-row span { font-size: 18px; }
        .ci-row strong { font-size: 13.5px; display: block; margin-bottom: 2px; }
        .ci-row p { font-size: 13.5px; color: var(--text-muted); }
        .weather-widget { padding: 22px; }
        .weather-widget h4 { margin-bottom: 14px; font-size: 14px; }
        .weather-list { display: flex; flex-direction: column; gap: 10px; }
        .weather-item { display: flex; align-items: center; gap: 10px; font-size: 13.5px; }
        .w-icon { font-size: 16px; }
        .w-city { flex: 1; color: var(--text-muted); }
        .w-temp { font-weight: 700; }
        .map-embed { overflow: hidden; padding: 0; }

        @media (max-width: 900px) {
          .contact-layout { grid-template-columns: 1fr; }
          .cf-row { flex-direction: column; }
        }
      `}</style>
    </div>
  )
}

