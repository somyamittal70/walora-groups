import { Link } from "react-router-dom";

const COLORS = {
  dark: "#13171F",
  darkSurface: "#1A1F2A",
  gold: "#D4AF37",
  text: "rgba(255,255,255,0.5)",
  textHover: "rgba(255,255,255,0.82)",
  border: "rgba(255,255,255,0.07)",
};

// SVG Social Icons
const InstagramSVG = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
  </svg>
);

const FacebookSVG = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const YoutubeSVG = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#13171F"/>
  </svg>
);

// SVG Contact Icons
const MapPinSVG = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={COLORS.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 3 }}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const PhoneSVG = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
  </svg>
);

const MailSVG = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={COLORS.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const ArrowRightSVG = () => (
  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="rgba(212,175,55,0.35)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const GlobeSVG = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={COLORS.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

const FooterLink = ({ to, children }) => (
  <li>
    <Link
      to={to}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        fontSize: 13,
        fontFamily: "Jost, sans-serif",
        fontWeight: 300,
        color: COLORS.text,
        textDecoration: "none",
        letterSpacing: "0.02em",
        transition: "color 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = COLORS.textHover)}
      onMouseLeave={(e) => (e.currentTarget.style.color = COLORS.text)}
    >
      <ArrowRightSVG />
      {children}
    </Link>
  </li>
);

const ColHeading = ({ children }) => (
  <h4
    style={{
      fontSize: 9,
      letterSpacing: "0.35em",
      textTransform: "uppercase",
      fontFamily: "Jost, sans-serif",
      fontWeight: 600,
      color: COLORS.gold,
      marginBottom: 20,
    }}
  >
    {children}
  </h4>
);

const SOCIAL_LINKS = [
  { icon: InstagramSVG, href: "https://instagram.com/waloragroup", label: "Instagram" },
  { icon: FacebookSVG, href: "https://facebook.com/waloragroup", label: "Facebook" },
  { icon: YoutubeSVG, href: "https://youtube.com/", label: "YouTube" },
];

const Footer = () => (
  <footer
    style={{
      background: COLORS.dark,
      color: "#fff",
      position: "relative",
      overflow: "hidden",
    }}
  >
    <style>{`
      .footer-watermark {
        position: absolute;
        top: 70%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: clamp(60px, 10vw, 180px);
        font-family: 'Cormorant Garamond', serif;
        font-weight: 500;
        color: rgba(212, 175, 55, 0.05);
        white-space: nowrap;
        pointer-events: none;
        z-index: 0;
        letter-spacing: 0.02em;
      }
      .footer-content { position: relative; z-index: 1; }
      .footer-grid {
        max-width: 1380px;
        margin: 0 auto;
        padding: clamp(40px, 3vw, 64px) clamp(20px, 4vw, 40px) clamp(40px, 5vw, 56px);
        display: grid;
        grid-template-columns: 2fr 1fr 1fr 1fr;
        gap: 48px;
      }
      .footer-bottom-inner {
        max-width: 1380px;
        margin: 0 auto;
        padding: 20px clamp(20px, 4vw, 40px);
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px;
      }
      .footer-social-btn {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: rgba(255,255,255,0.06);
        border: 1px solid rgba(255,255,255,0.1);
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(255,255,255,0.55);
        transition: all 0.25s;
        text-decoration: none;
        flex-shrink: 0;
      }
      .footer-social-btn:hover {
        background: #D4AF37;
        color: #fff;
        border-color: #D4AF37;
        transform: translateY(-2px);
      }
      .footer-contact-row {
        word-break: break-word;
        overflow-wrap: anywhere;
      }
      .footer-col-heading {
        word-break: break-word;
      }

      /* ── Tablet ── */
      @media (max-width: 900px) {
        .footer-grid { grid-template-columns: 1fr 1fr; gap: 36px; }
        .footer-brand-col { grid-column: 1 / -1; }
        .footer-brand-col p { max-width: 100% !important; }
        .footer-watermark { font-size: 60px; margin-top: 130px; }
      }

      /* ── Mobile ── */
      @media (max-width: 540px) {
        .footer-grid { grid-template-columns: 1fr; gap: 32px; }
        .footer-brand-col { grid-column: auto; }
        .footer-bottom-inner {
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 8px;
          padding-top: 16px;
          padding-bottom: 16px;
        }
        .footer-bottom-inner p,
        .footer-bottom-inner div {
          text-align: center;
          width: 100%;
        }
        .footer-watermark { font-size: 35px; margin-top: 180px; }
        .footer-social-row { justify-content: flex-start; flex-wrap: wrap; }
      }

      /* ── Very small screens ── */
      @media (max-width: 380px) {
        .footer-grid { padding-left: 16px !important; padding-right: 16px !important; gap: 28px; }
        .footer-bottom-inner { padding-left: 16px !important; padding-right: 16px !important; }
        .footer-watermark { font-size: 26px; }
      }
    `}</style>

    {/* Watermark */}
    <div className="footer-watermark">WALORA GROUP</div>

    <div className="footer-content">
      <div className="footer-grid">

        {/* Brand column */}
        <div className="footer-brand-col">
          <div style={{ marginBottom: 16 }}>
            <img
              src="/logo1.png"
              alt="Walora Group"
              style={{
                height: "clamp(52px, 8vw, 72px)",
                width: "auto",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>
          <p
            style={{
              fontSize: 13,
              fontFamily: "Jost, sans-serif",
              fontWeight: 300,
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.8,
              maxWidth: 280,
              marginBottom: 24,
            }}
          >
            Bollywood AeroCity Resorts — NCR's most promising luxury farm estate near Noida International Airport, Yamuna Expressway.
          </p>

          {/* Contact details */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
            {[
              {
                icon: <MapPinSVG />,
                text: "Village Sarakpur, G.B. Nagar, Near Dankaur, Yamuna Expressway Region, India",
              },
              {
                icon: <PhoneSVG style={{ color: COLORS.gold }} />,
                text: "+91 9654005400",
                href: "tel:+919654005400",
              },
              {
                icon: <MailSVG />,
                text: "info@waloragroup.com",
                href: "mailto:info@waloragroup.com",
              },
              {
                icon: <GlobeSVG />,
                text: "www.waloragroup.com",
                href: "https://www.waloragroup.com",
              },
            ].map(({ icon, text, href }) => (
              <div key={text} className="footer-contact-row" style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <span style={{ color: COLORS.gold, marginTop: 1 }}>{icon}</span>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    style={{
                      fontSize: 13,
                      fontFamily: "Jost, sans-serif",
                      fontWeight: 300,
                      color: "rgba(255,255,255,0.45)",
                      textDecoration: "none",
                      letterSpacing: "0.02em",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
                  >
                    {text}
                  </a>
                ) : (
                  <span
                    style={{
                      fontSize: 13,
                      fontFamily: "Jost, sans-serif",
                      fontWeight: 300,
                      color: "rgba(255,255,255,0.45)",
                      lineHeight: 1.6,
                    }}
                  >
                    {text}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Social icons (SVG) */}
          <div className="footer-social-row" style={{ display: "flex", gap: 8 }}>
            {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="footer-social-btn" aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Properties */}
        <div>
          <ColHeading>Properties</ColHeading>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              "Bollywood AeroCity Resorts",
              "1000 Sq. Yard Plots",
              "1500 Sq. Yard Plots",
              "2000 Sq. Yard Plots",
              "2500 Sq. Yard Plots",
            ].map((item) => (
              <FooterLink key={item} to="/properties">{item}</FooterLink>
            ))}
          </ul>
        </div>

        {/* Amenities */}
        <div>
          <ColHeading>Amenities</ColHeading>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              "Clubhouse & Gym",
              "Horse Riding Track",
              "Party Lawn & Deck",
              "Net Cricket",
              "24/7 CCTV Security",
            ].map((item) => (
              <FooterLink key={item} to="/services">{item}</FooterLink>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <ColHeading>Company</ColHeading>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
            {[
              ["About Us", "/about"],
              ["Gallery", "/gallery"],
              ["Blog", "/blog"],
              ["Contact", "/contact"],
            ].map(([label, to]) => (
              <FooterLink key={label} to={to}>{label}</FooterLink>
            ))}
          </ul>

          {/* Disclaimer note */}
          <p style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "Jost, sans-serif", lineHeight: 1.6 }}>
            This website is for information purposes only and does not constitute an offer for sale. Details subject to change.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: `1px solid ${COLORS.border}` }}>
        <div className="footer-bottom-inner">
          <p
            style={{
              fontSize: 12,
              fontFamily: "Jost, sans-serif",
              fontWeight: 300,
              color: "rgba(255,255,255,0.25)",
              margin: 0,
            }}
          >
            © 2026 Walora Group. All rights reserved.
          </p>
          <div style={{ fontSize: 12, fontFamily: "Jost, sans-serif", fontWeight: 300, color: "rgba(255,255,255,0.25)" }}>
            <a href="https://deboxtechnology.com" style={{ color: "inherit", textDecoration: "none" }}>
              DEVELOPED BY DEBOX TECHNOLOGY
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;