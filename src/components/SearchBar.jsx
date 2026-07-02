import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SearchBar({ compact = false }) {
  const navigate = useNavigate()
  const [destination, setDestination] = useState('')
  const [date, setDate] = useState('')
  const [guests, setGuests] = useState(2)

  const submit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (destination) params.set('q', destination)
    if (date) params.set('date', date)
    if (guests) params.set('guests', guests)
    navigate(`/destinations?${params.toString()}`)
  }

  return (
    <form onSubmit={submit} className={`search-bar ${compact ? 'compact' : ''}`}>
      <div className="field">
        <label>Destination</label>
        <input
          type="text"
          placeholder="Where to next?"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
      </div>
      <div className="divider" />
      <div className="field">
        <label>Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      <div className="divider" />
      <div className="field">
        <label>Guests</label>
        <select value={guests} onChange={(e) => setGuests(e.target.value)}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn btn-primary search-btn">
        🔍 Search
      </button>

      <style>{`
        .search-bar {
          display: flex; align-items: center; gap: 6px;
          background: #fff; border-radius: 999px;
          padding: 10px 10px 10px 26px;
          box-shadow: var(--shadow-pop);
          max-width: 780px;
        }
        .field { flex: 1; display: flex; flex-direction: column; gap: 2px; padding: 4px 10px; }
        .field label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--text-muted); }
        .field input, .field select {
          border: none; outline: none; font-size: 14px; color: var(--text); background: transparent; padding: 2px 0;
        }
        .divider { width: 1px; height: 34px; background: var(--line); }
        .search-btn { flex-shrink: 0; }
        @media (max-width: 760px) {
          .search-bar { flex-wrap: wrap; border-radius: var(--radius-md); padding: 16px; }
          .divider { display: none; }
          .field { width: 100%; padding: 8px 4px; border-bottom: 1px solid var(--line); }
          .search-btn { width: 100%; margin-top: 8px; }
        }
      `}</style>
    </form>
  )
}
