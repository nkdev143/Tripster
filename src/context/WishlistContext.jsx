import { createContext, useContext, useState } from 'react'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([])

  const isSaved = (id) => items.some((i) => i.id === id)

  const toggleWishlist = (item) => {
    setItems((prev) =>
      prev.some((i) => i.id === item.id)
        ? prev.filter((i) => i.id !== item.id)
        : [...prev, item]
    )
  }

  const removeFromWishlist = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  return (
    <WishlistContext.Provider value={{ items, isSaved, toggleWishlist, removeFromWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => useContext(WishlistContext)
