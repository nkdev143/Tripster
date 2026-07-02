import { createContext, useContext, useState } from 'react'

export const translations = {
  en: {
    heroTitle: 'Your next story starts somewhere out there.',
    heroSub: 'Handpicked destinations, honest pricing, and itineraries built by people who\u2019ve actually packed their bags and gone.',
    nav: { home: 'Home', destinations: 'Destinations', packages: 'Packages', hotels: 'Hotels', flights: 'Flights', gallery: 'Gallery', blog: 'Blog', contact: 'Contact' },
  },
  es: {
    heroTitle: 'Tu próxima historia comienza en algún lugar allá afuera.',
    heroSub: 'Destinos seleccionados, precios honestos e itinerarios creados por viajeros reales.',
    nav: { home: 'Inicio', destinations: 'Destinos', packages: 'Paquetes', hotels: 'Hoteles', flights: 'Vuelos', gallery: 'Galería', blog: 'Blog', contact: 'Contacto' },
  },
  ur: {
    heroTitle: 'Aapki agli kahani kahin door se shuru hoti hai.',
    heroSub: 'Muntakhab manzilein, imandar qeematen, aur haqiqi musafiron ke tajurbaat par mabni itinerary.',
    nav: { home: 'Home', destinations: 'Manzilen', packages: 'Packages', hotels: 'Hotels', flights: 'Flights', gallery: 'Gallery', blog: 'Blog', contact: 'Contact' },
  },
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')
  const t = translations[lang]
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
