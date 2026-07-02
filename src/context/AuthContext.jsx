import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const MOCK_BOOKINGS = [
  { id: 'BK-1042', package: 'Maldives Overwater Escape', date: '2026-08-14', travelers: 2, status: 'Confirmed', total: '$2,480' },
  { id: 'BK-0987', package: 'Swiss Alps Hiking Trail', date: '2026-05-02', travelers: 1, status: 'Completed', total: '$1,120' },
  { id: 'BK-0755', package: 'Bali Honeymoon Retreat', date: '2025-12-20', travelers: 2, status: 'Completed', total: '$1,890' },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [bookings] = useState(MOCK_BOOKINGS)

  const login = (email) => {
    setUser({ name: email.split('@')[0] || 'Traveler', email })
  }
  const signup = (name, email) => {
    setUser({ name, email })
  }
  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, bookings }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
