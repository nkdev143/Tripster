import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import Newsletter from './Newsletter.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <Newsletter variant="footer" />

        <div className="footer-grid">
          <div className="footer-brand">
            <Logo size={34} light />
            <p>Curated trips, honest prices, and support at every step of the journey.</p>
            <div className="socials">
              <a href="https://github.com/nkdev143" aria-label="github">Git</a>
              <a href="https://facebook.com/" aria-label="Facebook">FB</a>
              <a href="https://www.linkedin.com/in/nadeem-khan-a99372242?utm_source=share_via&utm_content=profile&utm_medium=member_android" target='blank  '>link</a>
           
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <Link to="/destinations">Destinations</Link>
            <Link to="/packages">Tour Packages</Link>
            <Link to="/hotels">Hotels</Link>
            <Link to="/flights">Flights</Link>
            <Link to="/gallery">Gallery</Link>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/blog">Travel Blog</Link>
            <Link to="/reviews">Reviews</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/dashboard">My Account</Link>
          </div>

          <div className="footer-col">
            <h4>Get in Touch</h4>
            <p>+923150523361</p>
            <p>nkswabi6677@gmail.com</p>
            <p>islamabad, pakistan</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Code With Nk. All rights reserved.</p>
          <p className="stamp coral">Fly · Explore · Repeat</p>
        </div>
      </div>

      <style>{`
        .footer { background: var(--teal-900); color: rgba(255,255,255,0.85); padding: 60px 0 28px; margin-top: 60px; }
        .footer-grid { display: grid; grid-template-columns: 1.6fr 1fr 1fr 1fr; gap: 40px; margin-top: 50px; }
        .footer-brand p { font-size: 14px; line-height: 1.6; margin: 14px 0 18px; max-width: 280px; color: rgba(255,255,255,0.65); }
        .socials { display: flex; gap: 10px; }
        .socials a {
          width: 36px; height: 36px; border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.25);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 700;
        }
        .socials a:hover { background: var(--coral-500); border-color: var(--coral-500); }
        .footer-col h4 { color: #fff; font-size: 15px; margin-bottom: 16px; font-family: var(--font-body); }
        .footer-col a, .footer-col p { display: block; font-size: 14px; color: rgba(255,255,255,0.65); margin-bottom: 10px; }
        .footer-col a:hover { color: var(--sky-400); }
        .footer-bottom {
          display: flex; justify-content: space-between; align-items: center;
          margin-top: 50px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.12);
          font-size: 13px; color: rgba(255,255,255,0.5);
        }
        @media (max-width: 860px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
          .footer-bottom { flex-direction: column; gap: 10px; text-align: center; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  )
}
