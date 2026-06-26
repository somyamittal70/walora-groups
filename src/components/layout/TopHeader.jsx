import { Link } from "react-router-dom";

// SVG social icons - no react-icons needed
const InstagramIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#1A1F2A"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
  </svg>
);

const TopHeader = () => {
  return (
    <>
      <style>{`
        .top-header {
          background: #1A1F2A;
          border-bottom: 1px solid rgba(212,175,55,0.12);
          padding: 3px 0;
        }
        .top-header-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .top-header-contact {
          display: flex;
          align-items: center;
          gap: 24px;
          font-family: Jost, sans-serif;
          font-size: 13px;
        }
        .top-header-contact a {
          display: flex;
          align-items: center;
          gap: 7px;
          text-decoration: none;
          color: rgba(255,255,255,0.7);
          transition: color 0.2s;
          white-space: nowrap;
        }
        .top-header-contact a:hover { color: #D4AF37; }
        .top-header-brand {
          text-decoration: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          flex-shrink: 0;
        }
        .top-header-brand-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 17px;
          letter-spacing: 0.22em;
          color: #ffffff;
          line-height: 1;
          white-space: nowrap;
        }
        .top-header-brand-bar {
          width: 40px;
          height: 1.5px;
          background: #D4AF37;
          margin-top: 5px;
          border-radius: 999px;
        }
        .top-header-socials {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .social-icon {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.6);
          transition: all 0.25s;
          text-decoration: none;
          flex-shrink: 0;
        }
        .social-icon:hover {
          background: #D4AF37;
          color: #fff;
          border-color: #D4AF37;
          transform: translateY(-2px);
        }
        @media (max-width: 900px) {
          .top-header-inner { padding: 0 20px; gap: 12px; }
          .top-header-contact { gap: 12px; font-size: 12px; }
          .top-header-email { display: none; }
          .top-header-brand-name { font-size: 15px; letter-spacing: 0.15em; }
        }
        @media (max-width: 600px) {
          .top-header-inner { flex-direction: row; align-items: center; padding: 5px 16px; gap: 6px; }
          .top-header-contact { font-size: 11px; gap: 8px; }
          .social-icon { width: 26px; height: 26px; }
          .top-header-brand-name { font-size: 13px; letter-spacing: 0.14em; }
        }
      `}</style>

      <div className="top-header">
        <div className="top-header-inner">

          {/* Left — Phone */}
          <div className="top-header-contact">
            <a href="tel:+919654005400">
              <PhoneIcon />
              <span>+91 9654005400</span>
            </a>
          </div>

          {/* Center — Brand */}
          <div className="hidden sm:block">
            <Link to="/" className="top-header-brand">
              <span className="top-header-brand-name">WALORA GROUP</span>
              <div className="top-header-brand-bar" />
            </Link>
          </div>

          {/* Right — Social icons (SVG) */}
          <div className="top-header-socials">
            {/* Instagram */}
            <a href="https://www.instagram.com/waloragroup/" target="_blank" rel="noreferrer" className="social-icon" aria-label="Instagram">
              <InstagramIcon />
            </a>
            {/* Facebook */}
            <a href="https://www.facebook.com/profile.php?id=61590551948081" target="_blank" rel="noreferrer" className="social-icon" aria-label="Facebook">
              <FacebookIcon />
            </a>
            {/* YouTube */}
            <a href="https://www.youtube.com/@waloragroup" target="_blank" rel="noreferrer" className="social-icon" aria-label="YouTube">
              <YoutubeIcon />
            </a>
          </div>

        </div>
      </div>
    </>
  );
};

export default TopHeader;