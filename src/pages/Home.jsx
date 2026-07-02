import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import DestinationCard from '../components/DestinationCard.jsx'
import PackageCard from '../components/PackageCard.jsx'
import Testimonial from '../components/Testimonial.jsx'
import BlogCard from '../components/BlogCard.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { destinations } from '../data/destinations.js'
import { packages } from '../data/packages.js'
import { testimonials } from '../data/testimonials.js'
import { blogs } from '../data/blogs.js'
import { useLanguage } from '../context/LanguageContext.jsx'

const whyUs = [
  { icon: '🧭', title: 'Curated Itineraries', desc: 'Every route is scouted and refined by travelers who\u2019ve actually been there.' },
  { icon: '💳', title: 'Transparent Pricing', desc: 'No hidden fees. What you see at checkout is exactly what you pay.' },
  { icon: '🛎️', title: '24/7 Trip Support', desc: 'Real humans on call before, during, and after every journey.' },
  { icon: '🌱', title: 'Responsible Travel', desc: 'Partnered with local operators who protect the places we visit.' },
]

export default function Home() {
  const { t } = useLanguage()
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-media">
          <img
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1600"
            alt="Mountain landscape at golden hour"
          />
          <div className="hero-overlay" />
        </div>
        <div className="container hero-content">
          <span className="stamp hero-stamp">No. 1 Rated Travel Platform · Est. 2026</span>
          <h1>{t.heroTitle}</h1>
          <p className="hero-sub">{t.heroSub}</p>
          <div className="hero-search-wrap">
            <SearchBar />
          </div>
          <div className="hero-stats">
            <div><strong>128k+</strong><span>Happy travelers</span></div>
            <div><strong>64</strong><span>Countries covered</span></div>
            <div><strong>4.9★</strong><span>Average rating</span></div>
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Where travelers are headed</span>
              <h2>Popular Destinations</h2>
            </div>
            <Link to="/destinations" className="btn btn-outline">View All Destinations</Link>
          </div>
          <div className="grid grid-4">
            {destinations.slice(0, 4).map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PACKAGES */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Ready-made trips</span>
              <h2>Featured Tour Packages</h2>
            </div>
            <Link to="/packages" className="btn btn-outline">Browse All Packages</Link>
          </div>
          <div className="grid grid-3">
            {packages.map((p) => (
              <PackageCard key={p.id} pkg={p} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Why travel with us</span>
            <h2>Built by travelers, for travelers</h2>
          </div>
          <div className="grid grid-4 why-grid">
            {whyUs.map((w) => (
              <div key={w.title} className="why-card">
                <span className="why-icon">{w.icon}</span>
                <h4>{w.title}</h4>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Traveler stories</span>
            <h2>What our guests say</h2>
          </div>
          <div className="grid grid-4">
            {testimonials.map((t) => (
              <Testimonial key={t.id} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">From the journal</span>
              <h2>Latest Travel Stories</h2>
            </div>
            <Link to="/blog" className="btn btn-outline">Visit the Blog</Link>
          </div>
          <div className="grid grid-3">
            {blogs.slice(0, 3).map((b) => <BlogCard key={b.id} post={b} />)}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="section">
        <div className="container">
          <Newsletter />
        </div>
      </section>

      <style>{`
        .hero { position: relative; min-height: 100vh; display: flex; align-items: center; overflow: hidden; }
        .hero-media { position: absolute; inset: 0; }
        .hero-media img { width: 100%; height: 100%; object-fit: cover; }
        .hero-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(14,59,54,0.55) 0%, rgba(14,59,54,0.78) 60%, rgba(14,59,54,0.95) 100%);
        }
        .hero-content { position: relative; z-index: 2; color: #fff; padding-top: 90px; }
        .hero-stamp { background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.5); color: #fff; margin-bottom: 26px; }
        .hero h1 { font-size: clamp(38px, 6vw, 68px); max-width: 780px; color: #fff; }
        .hero-sub { font-size: 17px; max-width: 540px; color: rgba(255,255,255,0.82); margin: 18px 0 36px; line-height: 1.6; }
        .hero-search-wrap { margin-bottom: 50px; }
        .hero-stats { display: flex; gap: 48px; }
        .hero-stats strong { display: block; font-family: var(--font-display); font-size: 26px; }
        .hero-stats span { font-size: 12.5px; color: rgba(255,255,255,0.65); }

        .section-head { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 40px; gap: 20px; flex-wrap: wrap; }
        .section-head h2 { font-size: 34px; }
        .section-head.center { flex-direction: column; align-items: center; text-align: center; }

        .why-grid { text-align: center; }
        .why-card { padding: 12px; }
        .why-icon { font-size: 34px; display: block; margin-bottom: 16px; }
        .why-card h4 { font-size: 17px; margin-bottom: 8px; }
        .why-card p { font-size: 13.5px; color: var(--text-muted); line-height: 1.6; }

        @media (max-width: 760px) {
          .hero-stats { gap: 28px; }
        }
      `}</style>
    </div>
  )
}
