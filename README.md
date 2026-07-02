# Tripster — Travel Booking Website (React)

A full-featured travel website UI built with React + Vite + React Router.
Includes a "passport stamp" branded logo, dark/light mode, and a demo (mock-data) multi-language switcher.

## 📁 Project Structure

```
tripster/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx              # App entry, wraps providers
│   ├── App.jsx                # Routes
│   ├── index.css              # Design tokens + global styles
│   ├── assets/
│   │   └── logo.svg           # Standalone Tripster logo
│   ├── context/
│   │   ├── ThemeContext.jsx      # Dark / light mode
│   │   ├── AuthContext.jsx       # Mock login/signup + bookings
│   │   ├── WishlistContext.jsx   # Save/remove wishlist items
│   │   └── LanguageContext.jsx   # Demo multi-language (EN/ES/UR)
│   ├── components/
│   │   ├── Logo.jsx, Navbar.jsx, Footer.jsx, ScrollToTop.jsx
│   │   ├── SearchBar.jsx, Newsletter.jsx
│   │   ├── DestinationCard.jsx, PackageCard.jsx, HotelCard.jsx
│   │   ├── BlogCard.jsx, Testimonial.jsx, ReviewCard.jsx
│   ├── pages/
│   │   ├── Home.jsx, Destinations.jsx, Packages.jsx, PackageDetails.jsx
│   │   ├── Booking.jsx, Hotels.jsx, Flights.jsx, Gallery.jsx
│   │   ├── Reviews.jsx, Blog.jsx, BlogPost.jsx
│   │   ├── Dashboard.jsx, Wishlist.jsx, Contact.jsx, Login.jsx, NotFound.jsx
│   └── data/
│       ├── destinations.js, packages.js, hotels.js, blogs.js, testimonials.js
```

## ▶️ How to run

1. Install [Node.js](https://nodejs.org) (v18+ recommended).
2. Open a terminal in this folder and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the URL shown in the terminal (usually `http://localhost:5173`).

To build for production:
```bash
npm run build
npm run preview
```

## ✨ Features included

- Full-screen hero with search bar (destination, date, guests)
- Popular destinations + featured tour packages
- Destinations page: search, filters (country, budget, duration, style), illustrative map, photo gallery
- Package details: itinerary, included/excluded, hotel info, transport, Book Now
- Multi-step booking flow (dates → travelers → info → payment demo → confirmation)
- Hotels listing with filters, amenities, ratings
- Flights search (mock results, filters)
- Gallery with categories + lightbox preview
- Reviews with rating breakdown + review submission
- Travel blog with categories, search, and article page
- User dashboard: bookings, wishlist, profile, change password (mock/demo)
- Wishlist: save, remove, share
- Contact page: form, map embed, weather snapshot
- **Global floating AI Chatbot** (bottom-right, all pages) with keyword-based smart replies + quick-reply chips
- **Global floating WhatsApp button** (bottom-left, all pages) — opens a pre-filled chat in WhatsApp
- Dark / light mode toggle
- Demo multi-language switcher (English / Spanish / Urdu)
- Fully responsive layout

## 🔌 Notes on integrations

Some features are UI-complete but backed by mock data since they need real backend/API keys:
- **Payments**: booking flow includes a payment step UI; no real payment gateway is wired in — plug in Stripe/PayPal when ready.
- **Auth**: login/signup is a local demo (no backend) — connect to your own auth service (Firebase, Auth0, custom API) for production.
- **Live chat / AI Chatbot**: uses simple keyword matching for demo replies — connect a real LLM API (or Intercom/Crisp) for production-grade answers.
- **WhatsApp button**: update the phone number in `src/components/WhatsAppButton.jsx` (`const phone = '14155550148'`) to your real business number.
- **Weather**: static snapshot — connect a weather API (e.g. OpenWeather) for live data.
- **Google Map**: uses a keyless `google.com/maps` embed — swap in the Maps JavaScript API for full interactivity.
- **Images**: sourced from Unsplash/Pravatar demo URLs — replace with your own assets before going live.
