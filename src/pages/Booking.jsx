import { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { packages } from '../data/packages.js'

export default function Booking() {
  const location = useLocation()
  const preselected = location.state?.pkg || location.state?.hotel

  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    packageId: preselected?.id || packages[0].id,
    date: '',
    travelers: 2,
    name: '',
    email: '',
    phone: '',
    payment: 'card',
  })
  const [confirmed, setConfirmed] = useState(false)

  const selectedPkg = packages.find((p) => p.id === form.packageId) || packages[0]
  const total = selectedPkg.price * Number(form.travelers || 1)

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const next = (e) => { e.preventDefault(); setStep((s) => Math.min(s + 1, 4)) }
  const back = () => setStep((s) => Math.max(s - 1, 1))

  const confirmBooking = (e) => {
    e.preventDefault()
    setConfirmed(true)
  }

  if (confirmed) {
    return (
      <div className="booking-page">
        <section className="page-hero"><div className="container"><h1>Booking Confirmed</h1></div></section>
        <section className="section">
          <div className="container">
            <div className="confirm-card card">
              <span className="stamp coral">Confirmed ✓</span>
              <h2>Thanks, {form.name.split(' ')[0] || 'Traveler'}! Your trip is booked.</h2>
              <p>A confirmation email has been sent to <b>{form.email}</b>. Booking reference below.</p>
              <div className="confirm-grid">
                <div><span>Booking ID</span><b>BK-{Math.floor(1000 + Math.random() * 9000)}</b></div>
                <div><span>Package</span><b>{selectedPkg.title}</b></div>
                <div><span>Date</span><b>{form.date || 'To be confirmed'}</b></div>
                <div><span>Travelers</span><b>{form.travelers}</b></div>
                <div><span>Total Paid</span><b>${total}</b></div>
              </div>
              <div className="confirm-actions">
                <Link to="/dashboard" className="btn btn-primary">Go to My Bookings</Link>
                <Link to="/" className="btn btn-outline">Back to Home</Link>
              </div>
            </div>
          </div>
        </section>
        <style>{`
          .confirm-card { padding: 44px; text-align: center; max-width: 620px; margin: 0 auto; }
          .confirm-card h2 { margin: 16px 0 8px; font-size: 26px; }
          .confirm-card p { color: var(--text-muted); margin-bottom: 30px; }
          .confirm-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; text-align: left; margin-bottom: 30px; }
          .confirm-grid div { padding: 14px; background: var(--bg-alt); border-radius: var(--radius-sm); }
          .confirm-grid span { display: block; font-size: 11px; text-transform: uppercase; color: var(--text-muted); margin-bottom: 4px; }
          .confirm-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
        `}</style>
      </div>
    )
  }

  return (
    <div className="booking-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Almost there</span>
          <h1>Complete Your Booking</h1>
        </div>
      </section>

      <section className="section">
        <div className="container booking-layout">
          <div className="booking-main card">
            <div className="steps">
              {['Trip Details', 'Travelers', 'Your Info', 'Payment'].map((label, i) => (
                <div key={label} className={`step-pill ${step === i + 1 ? 'active' : step > i + 1 ? 'done' : ''}`}>
                  <span>{i + 1}</span>{label}
                </div>
              ))}
            </div>

            {step === 1 && (
              <form onSubmit={next} className="booking-form">
                <label>Select Package</label>
                <select value={form.packageId} onChange={(e) => update('packageId', e.target.value)}>
                  {packages.map((p) => <option key={p.id} value={p.id}>{p.title} — ${p.price}</option>)}
                </select>
                <label>Travel Date</label>
                <input type="date" required value={form.date} onChange={(e) => update('date', e.target.value)} />
                <button className="btn btn-primary btn-block" type="submit">Continue</button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={next} className="booking-form">
                <label>Number of Travelers</label>
                <input type="number" min="1" max="12" value={form.travelers} onChange={(e) => update('travelers', e.target.value)} />
                <div className="form-actions">
                  <button type="button" className="btn btn-outline" onClick={back}>Back</button>
                  <button className="btn btn-primary" type="submit">Continue</button>
                </div>
              </form>
            )}

            {step === 3 && (
              <form onSubmit={next} className="booking-form">
                <label>Full Name</label>
                <input type="text" required value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Jordan Lee" />
                <label>Email</label>
                <input type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="jordan@email.com" />
                <label>Phone</label>
                <input type="tel" required value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+1 415 555 0148" />
                <div className="form-actions">
                  <button type="button" className="btn btn-outline" onClick={back}>Back</button>
                  <button className="btn btn-primary" type="submit">Continue</button>
                </div>
              </form>
            )}

            {step === 4 && (
              <form onSubmit={confirmBooking} className="booking-form">
                <label>Payment Method</label>
                <div className="pay-options">
                  {['card', 'paypal', 'bank'].map((m) => (
                    <button type="button" key={m} className={`pay-chip ${form.payment === m ? 'active' : ''}`} onClick={() => update('payment', m)}>
                      {m === 'card' ? '💳 Card' : m === 'paypal' ? '🅿️ PayPal' : '🏦 Bank Transfer'}
                    </button>
                  ))}
                </div>
                <p className="pay-note">Payment integration is coming soon — this step is a demo and won\u2019t charge you.</p>
                <div className="form-actions">
                  <button type="button" className="btn btn-outline" onClick={back}>Back</button>
                  <button className="btn btn-primary" type="submit">Confirm Booking</button>
                </div>
              </form>
            )}
          </div>

          <aside className="booking-summary card">
            <img src={selectedPkg.image} alt={selectedPkg.title} />
            <div className="summary-body">
              <h4>{selectedPkg.title}</h4>
              <p>{selectedPkg.destination} · {selectedPkg.duration}</p>
              <div className="flight-divider" />
              <div className="sum-row"><span>Price per person</span><b>${selectedPkg.price}</b></div>
              <div className="sum-row"><span>Travelers</span><b>{form.travelers}</b></div>
              <div className="sum-row total"><span>Total</span><b>${total}</b></div>
            </div>
          </aside>
        </div>
      </section>

      <style>{`
        .booking-layout { display: grid; grid-template-columns: 1fr 340px; gap: 32px; align-items: start; }
        .booking-main { padding: 32px; }
        .steps { display: flex; gap: 10px; margin-bottom: 30px; flex-wrap: wrap; }
        .step-pill { display: flex; align-items: center; gap: 8px; font-size: 12.5px; font-weight: 600; color: var(--text-muted); padding: 8px 14px; border-radius: 999px; background: var(--bg-alt); }
        .step-pill span { width: 20px; height: 20px; border-radius: 50%; background: var(--line); display: flex; align-items: center; justify-content: center; font-size: 11px; }
        .step-pill.active { background: var(--coral-500); color: #fff; }
        .step-pill.active span { background: rgba(255,255,255,0.3); }
        .step-pill.done { color: var(--teal-500); }
        .booking-form { display: flex; flex-direction: column; gap: 6px; max-width: 460px; }
        .booking-form label { font-size: 13px; font-weight: 600; margin-top: 14px; }
        .booking-form input, .booking-form select {
          padding: 12px 14px; border-radius: var(--radius-sm); border: 1px solid var(--line);
          background: var(--bg-alt); color: var(--text); font-size: 14px;
        }
        .form-actions { display: flex; gap: 12px; margin-top: 24px; }
        .pay-options { display: flex; gap: 10px; margin-top: 8px; flex-wrap: wrap; }
        .pay-chip { padding: 12px 16px; border-radius: var(--radius-sm); border: 1px solid var(--line); background: var(--bg-alt); font-size: 13.5px; font-weight: 600; }
        .pay-chip.active { border-color: var(--coral-500); color: var(--coral-600); background: rgba(255,111,89,0.08); }
        .pay-note { font-size: 12.5px; color: var(--text-muted); margin-top: 14px; }
        .booking-summary { overflow: hidden; position: sticky; top: 100px; }
        .booking-summary img { height: 160px; width: 100%; object-fit: cover; }
        .summary-body { padding: 20px; }
        .summary-body h4 { font-size: 16px; margin-bottom: 4px; }
        .summary-body p { font-size: 13px; color: var(--text-muted); }
        .sum-row { display: flex; justify-content: space-between; font-size: 13.5px; margin-bottom: 8px; color: var(--text-muted); }
        .sum-row.total { font-size: 16px; color: var(--text); font-weight: 700; margin-top: 10px; }
        .booking-form button.btn-block { margin-top: 22px; }

        @media (max-width: 900px) {
          .booking-layout { grid-template-columns: 1fr; }
          .booking-summary { position: static; }
        }
      `}</style>
    </div>
  )
}
