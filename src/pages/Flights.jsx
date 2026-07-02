import { useState } from 'react'

const mockFlights = [
  { id: 'f1', airline: 'Aegean Air', from: 'JFK', to: 'ATH', depart: '08:40', arrive: '21:15', duration: '9h 35m', price: 640, stops: 'Nonstop' },
  { id: 'f2', airline: 'SkyBridge', from: 'JFK', to: 'ATH', depart: '13:10', arrive: '04:55', duration: '10h 45m', price: 520, stops: '1 stop' },
  { id: 'f3', airline: 'Nordwing', from: 'JFK', to: 'ATH', depart: '19:25', arrive: '11:10', duration: '10h 45m', price: 585, stops: '1 stop' },
  { id: 'f4', airline: 'Aegean Air', from: 'JFK', to: 'ATH', depart: '23:50', arrive: '13:05', duration: '10h 15m', price: 705, stops: 'Nonstop' },
]

export default function Flights() {
  const [tripType, setTripType] = useState('round')
  const [from, setFrom] = useState('New York (JFK)')
  const [to, setTo] = useState('Athens (ATH)')
  const [searched, setSearched] = useState(false)
  const [airlineFilter, setAirlineFilter] = useState('All')

  const airlines = ['All', ...new Set(mockFlights.map((f) => f.airline))]
  const results = mockFlights.filter((f) => airlineFilter === 'All' || f.airline === airlineFilter)

  return (
    <div className="flights-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Optional add-on</span>
          <h1>Flights</h1>
          <p>Search flights to pair with any Tripster package.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="flight-search card">
            <div className="trip-type">
              <button className={tripType === 'round' ? 'active' : ''} onClick={() => setTripType('round')}>Round-trip</button>
              <button className={tripType === 'one' ? 'active' : ''} onClick={() => setTripType('one')}>One-way</button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setSearched(true) }} className="flight-form">
              <div className="ff-field">
                <label>From</label>
                <input value={from} onChange={(e) => setFrom(e.target.value)} />
              </div>
              <div className="ff-field">
                <label>To</label>
                <input value={to} onChange={(e) => setTo(e.target.value)} />
              </div>
              <div className="ff-field">
                <label>Departure</label>
                <input type="date" />
              </div>
              {tripType === 'round' && (
                <div className="ff-field">
                  <label>Return</label>
                  <input type="date" />
                </div>
              )}
              <button type="submit" className="btn btn-primary">Search Flights</button>
            </form>
          </div>

          {searched && (
            <div className="flight-results">
              <div className="fr-head">
                <p>{results.length} flights found from {from} to {to}</p>
                <select value={airlineFilter} onChange={(e) => setAirlineFilter(e.target.value)} className="filter-input">
                  {airlines.map((a) => <option key={a}>{a}</option>)}
                </select>
              </div>
              {results.map((f) => (
                <div key={f.id} className="flight-row card">
                  <div className="fr-airline">
                    <strong>{f.airline}</strong>
                    <span>{f.stops}</span>
                  </div>
                  <div className="fr-times">
                    <div><b>{f.depart}</b><span>{f.from}</span></div>
                    <div className="flight-divider" style={{ margin: 0, minWidth: 70 }}>
                      <span style={{ fontSize: 11 }}>{f.duration}</span>
                    </div>
                    <div><b>{f.arrive}</b><span>{f.to}</span></div>
                  </div>
                  <div className="fr-price">
                    <b>${f.price}</b>
                    <button className="btn btn-sm btn-primary">Select</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <style>{`
        .flight-search { padding: 26px; }
        .trip-type { display: flex; gap: 8px; margin-bottom: 20px; }
        .trip-type button { padding: 8px 16px; border-radius: 999px; border: 1px solid var(--line); background: var(--bg-alt); font-size: 13px; font-weight: 600; color: var(--text-muted); }
        .trip-type button.active { background: var(--teal-900); color: #fff; border-color: var(--teal-900); }
        .flight-form { display: flex; gap: 16px; flex-wrap: wrap; align-items: flex-end; }
        .ff-field { display: flex; flex-direction: column; gap: 6px; min-width: 170px; flex: 1; }
        .ff-field label { font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--text-muted); }
        .ff-field input { padding: 11px 14px; border-radius: var(--radius-sm); border: 1px solid var(--line); background: var(--bg-alt); color: var(--text); }
        .flight-results { margin-top: 34px; }
        .fr-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; color: var(--text-muted); font-size: 14px; }
        .filter-input { padding: 9px 14px; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); font-size: 13px; }
        .flight-row { display: flex; align-items: center; justify-content: space-between; padding: 20px 26px; margin-bottom: 14px; gap: 20px; flex-wrap: wrap; }
        .fr-airline { display: flex; flex-direction: column; gap: 4px; min-width: 130px; }
        .fr-airline span { font-size: 12px; color: var(--text-muted); }
        .fr-times { display: flex; align-items: center; gap: 14px; flex: 1; justify-content: center; }
        .fr-times div { text-align: center; }
        .fr-times b { display: block; font-size: 17px; }
        .fr-times span { font-size: 12px; color: var(--text-muted); }
        .fr-price { display: flex; align-items: center; gap: 14px; }
        .fr-price b { font-size: 19px; }
        @media (max-width: 760px) {
          .flight-row { flex-direction: column; align-items: stretch; text-align: center; }
          .fr-times { flex-direction: column; }
        }
      `}</style>
    </div>
  )
}
