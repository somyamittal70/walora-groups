import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ChevronDown,
  ArrowRight,
  Home,
  Building2,
  Trees,
  Phone,
  Mail,
  MapPin,
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
  Shield,
  Award,
  Clock,
  HeartHandshake,
  TrendingUp,
  Key,
  BarChart3,
  ZoomIn,
  Menu,
  X,
  Calendar,
} from "lucide-react";
import { Link } from "react-router-dom";
import brochurePdf from "../assets/Brochure.pdf";

const COLORS = {
  bg: "#F5F0E8",
  bgAlt: "#FFFFFF",
  text: "#2D3748",
  textLight: "#718096",
  textMuted: "#A0AEC0",
  gold: "#D4AF37",
  dark: "#1A202C",
  border: "#E2D9C8",
  borderLight: "#EDE8DE",
};

// ─── BROCHURE DATA ────────────────────────────────────────────────
// Project: Bollywood AeroCity Resorts by Walora Group
// Location: Village Sarakpur, G.B. Nagar, Near Dankaur, Yamuna Expressway
// Plot sizes: 1000 | 1500 | 2000 | 2500 Sq. Yards @ ₹17,500/yard

const IMAGES = {
  // Hero — the uploaded banner.png (same mango orchard villa)
  hero: "/banner.png",
  // Site images using Unsplash — matching brochure categories
  farmhouse1:
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  farmhouse2:
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
  villa1:
    "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
  villa2:
    "https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=800&q=80",
  interior1:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
  interior2:
    "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80",
  pool: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
  aerial:
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
  // Amenity images matching brochure
  clubhouse:
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
  horsetrack:
    "https://media.istockphoto.com/id/2156995310/photo/horsewomen-riding-horses-at-the-equestrian-center-on-a-summer-day.jpg?s=612x612&w=0&k=20&c=CU0PRdmioXclvaJB2ErEu0CIHFlOdDKVQ08-fVQROKc=",
  mango:
    "https://i.pinimg.com/736x/3c/05/04/3c05040010eb7931a3aaf25722c12072.jpg",
  archery:
    "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=800&q=80",
  bonfire:
    "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
  cafe: "https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=800&q=80",
  party:
    "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
  // Testimonials
  client1:
    "https://i.pinimg.com/736x/de/aa/f7/deaaf7812a6a7258ac5b45a4cf9cb65c.jpg",
  client2:
    "https://i.pinimg.com/736x/7a/61/8f/7a618f247fe88e16b52463359ba10bf5.jpg",
  client3:
    "https://i.pinimg.com/736x/5c/37/c3/5c37c3d81fd172dc75ce32aea10fbaa9.jpg",
};

const PROPERTIES = [
  {
    id: 1,
    title: "Bollywood AeroCity — Block A",
    location: "Near Dankaur, Yamuna Expressway",
    price: "₹1.75 Cr",
    type: "Farmhouse",
    beds: 3,
    area: "1000 Sq. Yards",
    img: IMAGES.farmhouse1,
    tag: "New Launch",
  },
  {
    id: 2,
    title: "Bollywood AeroCity — Block B",
    location: "Near Dankaur, Yamuna Expressway",
    price: "₹2.62 Cr",
    type: "Farmhouse",
    beds: 4,
    area: "1500 Sq. Yards",
    img: IMAGES.villa1,
    tag: "Featured",
  },
  {
    id: 3,
    title: "Bollywood AeroCity — Block C",
    location: "Near Dankaur, Yamuna Expressway",
    price: "₹3.50 Cr",
    type: "Farmhouse",
    beds: 5,
    area: "2000 Sq. Yards",
    img: IMAGES.farmhouse2,
    tag: null,
  },
];

const TESTIMONIALS = [
  {
    name: "Himanshi Rana",
    role: "Investor, Delhi NCR",
    text: "Walora Group helped us find our dream farmhouse estate near Yamuna Expressway. The team's understanding of our needs was exceptional — an investment we're incredibly proud of.",
    rating: 5,
    image: IMAGES.client1,
  },
  {
    name: "Aditya Bhatia",
    role: "Bhatia Group",
    text: "Unparalleled service and access to properties that aren't listed anywhere else. Bollywood AeroCity Resorts has exceeded every expectation in design and return on investment.",
    rating: 5,
    image: IMAGES.client2,
  },
  {
    name: "Raanu Sharma",
    role: "Sharma & Associates",
    text: "From site visits to legal documentation, Walora Group handled everything with absolute professionalism. A truly white-glove experience from start to finish.",
    rating: 5,
    image: IMAGES.client3,
  },
];

const FEATURES = [
  {
    icon: Award,
    title: "Premium Green Infrastructure",
    desc: "Every estate surrounded by Mango & Guava orchards with premium landscaping and lush green cover.",
  },
  {
    icon: Shield,
    title: "Government Electricity",
    desc: "Assured government electricity provision across all plots with organised estate planning.",
  },
  {
    icon: TrendingUp,
    title: "High ROI Location",
    desc: "Just 5 mins from New Noida and 15 mins from Noida International Airport — NCR's next big growth nucleus.",
  },
  {
    icon: Clock,
    title: "24/7 CCTV Security",
    desc: "Round-the-clock surveillance with security guards and covered boundary walls for complete peace of mind.",
  },
  {
    icon: HeartHandshake,
    title: "Pakka Construction Allowed",
    desc: "Freedom to build signature luxury farm villas, private pools, and resort-style farmhouses on your plot.",
  },
  {
    icon: Key,
    title: "Planned Gated Development",
    desc: "Organised gated community with RCC roads, fancy street lights, and a dedicated facility & maintenance office.",
  },
];

const INVESTMENTS = [
  {
    icon: TrendingUp,
    title: "Farmhouse Investment",
    stat: "25–40%",
    statLabel: "Appreciation in 3 Years",
    desc: "Yamuna Expressway corridor near Noida International Airport has consistently delivered exceptional capital gains — India's next big aviation & investment hub.",
  },
  {
    icon: BarChart3,
    title: "YEIDA Film City Proximity",
    stat: "15 Mins",
    statLabel: "From YEIDA Film City",
    desc: "North India's largest 1,000-acre integrated Film City project drives massive growth in the YEIDA region alongside electronics, logistics, and aviation sectors.",
  },
  {
    icon: Shield,
    title: "Plot Entry Range",
    stat: "₹1.75Cr+",
    statLabel: "Starting @ ₹17,500/Yard",
    desc: "Available in 1000, 1500, 2000 & 2500 Sq. Yard plots — gated, secure, government-approved farmhouse development for weekend homes and long-term investment.",
  },
];

const SERVICES = [
  {
    title: "Buy",
    subtitle: "Farm Estates",
    desc: "Exclusive farmhouse plots in Bollywood AeroCity Resorts — 1000 to 2500 Sq. Yards, gated and government-approved near Yamuna Expressway.",
    image:
      "https://i.pinimg.com/736x/8b/24/97/8b24976eb71950ebf85df8df36e1645e.jpg",
  },
  {
    title: "Build",
    subtitle: "Luxury Farm Villas",
    desc: "Freedom to construct signature luxury farmhouses, private pools, multi-generational estates, and resort-style villas on your plot.",
    image:
      "https://i.pinimg.com/736x/2e/12/bf/2e12bf9f0b02558fac52f464e448358d.jpg",
  },
  {
    title: "Lifestyle",
    subtitle: "World-Class Amenities",
    desc: "Clubhouse, gym, horse riding track, archery, net cricket, party lawn, bonfire area, café, and organic farming spaces — all within the gated community.",
    image:
      "https://i.pinimg.com/736x/fb/5c/9f/fb5c9fff5009eb707086772033a18af5.jpg",
  },
  {
    title: "Invest",
    subtitle: "High-Growth Corridor",
    desc: "15 mins from Noida International Airport, 5 mins from New Noida, and along Yamuna Expressway — NCR's most promising future infrastructure corridor.",
    image:
      "https://i.pinimg.com/736x/6e/d7/99/6ed799d2cca87b1d5094964d17ec411d.jpg",
  },
];

const GALLERY_ITEMS = [
  { img: IMAGES.farmhouse1, label: "Farm Estate", span: "" },
  { img: IMAGES.clubhouse, label: "Clubhouse & Pool", span: "" },
  { img: IMAGES.horsetrack, label: "Horse Riding Track", span: "" },
  { img: IMAGES.villa1, label: "Luxury Villa", span: "" },
  { img: IMAGES.mango, label: "The Amber Estate", span: "col-span-2" },
];

// Connectivity data from brochure
const CONNECTIVITY = [
  { time: "5 Mins", place: "New Noida", color: "#D4AF37" },
  { time: "8 Mins", place: "Dankaur Railway Station", color: "#C0392B" },
  { time: "10 Mins", place: "Dankaur (Greater Noida)", color: "#27AE60" },
  {
    time: "15 Mins",
    place: "Galgotias University (Pari Chowk)",
    color: "#27AE60",
  },
  { time: "15 Mins", place: "GT Road", color: "#1A202C" },
  { time: "15 Mins", place: "YEIDA Film City", color: "#E67E22" },
  { time: "15 Mins", place: "Noida International Airport", color: "#2980B9" },
];

const TABS = ["Farmhouses", "Villas", "Residential", "Commercial"];
const FILTERS = ["All", "Farmhouses", "Villas"];
const STATS = [
  { value: "600+", label: "Properties Sold" },
  { value: "₹2000Cr+", label: "Transactions" },
  { value: "20+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
];

// ─── RESPONSIVE HOOK ─────────────────────────────────────────────
const useBreakpoint = () => {
  const [w, setW] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1280,
  );
  useEffect(() => {
    const handler = () => setW(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return {
    isMobile: w < 640,
    isTablet: w >= 640 && w < 1024,
    isDesktop: w >= 1024,
    width: w,
  };
};

// ─── GLOBAL STYLES ────────────────────────────────────────────────
const GlobalStyles = () => (
  <>
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap"
      rel="stylesheet"
    />
    <style>{`
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { overflow-x: hidden; }
      input, select, textarea, button { font-family: 'Jost', sans-serif; }
      select option { color: #2D3748; background: #fff; }
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: #F5F0E8; }
      ::-webkit-scrollbar-thumb { background: #D4AF37; border-radius: 3px; }
      .hide-scrollbar::-webkit-scrollbar { display: none; }
      .hide-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
      .nav-link { transition: color 0.2s; }
      .nav-link:hover { color: #D4AF37 !important; }
      .prop-card:hover { transform: translateY(-6px); box-shadow: 0 16px 48px rgba(45,55,72,0.12) !important; }
      .prop-card { transition: transform 0.3s, box-shadow 0.3s; }
      .prop-card img { transition: transform 0.6s; }
      .prop-card:hover img { transform: scale(1.06); }
      .srv-desc { opacity: 0; transform: translateY(8px); transition: all 0.3s; }
      .srv-card:hover .srv-desc { opacity: 1 !important; transform: translateY(0) !important; }
      .srv-card:hover .srv-overlay { background: linear-gradient(to top, rgba(15,20,25,0.95) 0%, rgba(15,20,25,0.5) 60%, transparent 100%) !important; }
      .feat-card { transition: transform 0.3s; }
      .feat-card:hover { transform: translateY(-4px); }
      .inv-card { transition: border-color 0.3s, background 0.3s; }
      .inv-card:hover { border-color: rgba(212,175,55,0.5) !important; background: rgba(212,175,55,0.04) !important; }
      .gal-item img { transition: transform 0.6s; }
      .gal-item:hover img { transform: scale(1.08); }
      .gal-overlay { opacity: 0; transition: opacity 0.3s; }
      .gal-item:hover .gal-overlay { opacity: 1; }
      input:focus, select:focus, textarea:focus { border-color: #D4AF37 !important; outline: none; }
      .mobile-nav { transform: translateX(100%); transition: transform 0.35s ease; }
      .mobile-nav.open { transform: translateX(0); }
      .about-video-wrap { position: relative; }
      .about-video-wrap video { transition: transform 0.6s ease; }
      .about-video-wrap:hover video { transform: scale(1.03); }
      @media (max-width: 639px) {
        .srv-desc { opacity: 1 !important; transform: translateY(0) !important; }
      }
    `}</style>
  </>
);

// ─── SHARED ──────────────────────────────────────────────────────
const SectionLabel = ({ children, light = false }) => (
  <div
    style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}
  >
    <span style={{ width: 32, height: 1, background: COLORS.gold }} />
    <span
      style={{
        fontSize: 10,
        letterSpacing: "0.3em",
        textTransform: "uppercase",
        color: light ? "rgba(255,255,255,0.45)" : COLORS.textLight,
        fontFamily: "Jost, sans-serif",
        fontWeight: 500,
      }}
    >
      {children}
    </span>
  </div>
);

// ─── NAVBAR ──────────────────────────────────────────────────────
const Navbar = () => {
  const { isMobile, isTablet } = useBreakpoint();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navLinks = ["Properties", "Services", "About", "Invest", "Contact"];

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: isMobile ? "0 16px" : "0 40px",
          height: isMobile ? 56 : 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled ? "rgba(15,20,25,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(212,175,55,0.15)" : "none",
          transition: "background 0.3s, border-color 0.3s",
        }}
      >
        <div
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: isMobile ? 15 : 20,
            fontWeight: 600,
            color: "#fff",
            letterSpacing: "0.04em",
            cursor: "pointer",
          }}
        >
          WALORA <span style={{ color: COLORS.gold }}>GROUP</span>
        </div>

        {!isMobile && !isTablet && (
          <div style={{ display: "flex", gap: 32 }}>
            {navLinks.map((link) => (
              <a
                key={link}
                className="nav-link"
                href="#"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.75)",
                  fontFamily: "Jost, sans-serif",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                {link}
              </a>
            ))}
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {!isMobile && (
            <button
              style={{
                background: COLORS.gold,
                color: COLORS.dark,
                border: "none",
                borderRadius: 10,
                padding: "10px 20px",
                fontSize: 10,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontFamily: "Jost, sans-serif",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Book Site Visit
            </button>
          )}
          {(isMobile || isTablet) && (
            <button
              onClick={() => setMenuOpen((v) => !v)}
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 8,
                padding: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "#fff",
              }}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`mobile-nav ${menuOpen ? "open" : ""}`}
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: Math.min(
            300,
            typeof window !== "undefined" ? window.innerWidth * 0.85 : 300,
          ),
          background: "rgba(15,20,25,0.98)",
          backdropFilter: "blur(20px)",
          zIndex: 999,
          padding: "72px 28px 40px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
          borderLeft: "1px solid rgba(212,175,55,0.15)",
          overflowY: "auto",
        }}
      >
        {navLinks.map((link, i) => (
          <motion.a
            key={link}
            href="#"
            onClick={() => setMenuOpen(false)}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: menuOpen ? 1 : 0, x: menuOpen ? 0 : 20 }}
            transition={{ delay: i * 0.07 }}
            style={{
              fontSize: 22,
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 500,
              color: "#fff",
              textDecoration: "none",
              padding: "13px 0",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            {link}
          </motion.a>
        ))}
        <button
          style={{
            marginTop: 28,
            background: COLORS.gold,
            color: COLORS.dark,
            border: "none",
            borderRadius: 12,
            padding: "15px",
            fontSize: 11,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontFamily: "Jost, sans-serif",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Book a Site Visit
        </button>
        <div
          style={{
            marginTop: "auto",
            fontSize: 12,
            color: "rgba(255,255,255,0.3)",
            fontFamily: "Jost, sans-serif",
            paddingTop: 24,
          }}
        >
          +91 9654005400
        </div>
      </div>
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 998,
            background: "rgba(0,0,0,0.4)",
          }}
        />
      )}
    </>
  );
};

// ─── HERO ────────────────────────────────────────────────────────
const Hero = () => {
  const { isMobile, isTablet } = useBreakpoint();
  const [activeTab, setActiveTab] = useState("Farmhouses");

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0 }}>
        <motion.img
          src="/banner.png"
          alt="Bollywood AeroCity Resorts"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          animate={{ scale: [1, 1.08], x: [0, -10] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(12,16,14,0.7) 0%, rgba(15,20,18,0.4) 45%, rgba(10,14,12,0.8) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0) 40%, rgba(0,0,0,0.45) 100%)",
          }}
        />
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: 1280,
          margin: "0 auto",
          padding: isMobile ? "80px 16px 100px" : "0 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 14,
          }}
        >
          <span
            style={{
              width: isMobile ? 20 : 40,
              height: 1,
              background: COLORS.gold,
            }}
          />
          <span
            className="uppercase text-[9px] tracking-[0.1em] md:tracking-[0.3em]"
            style={{ color: COLORS.gold, fontFamily: "Jost, sans-serif" }}
          >
            NCR's Most Promising Future Infrastructure Corridor
          </span>
          <span
            style={{
              width: isMobile ? 20 : 40,
              height: 1,
              background: COLORS.gold,
            }}
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: isMobile
              ? "clamp(36px, 11vw, 60px)"
              : "clamp(52px, 8vw, 90px)",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 0.95,
            letterSpacing: "-0.01em",
            marginBottom: 6,
            textShadow: "0 2px 24px rgba(0,0,0,0.25)",
          }}
        >
          BOLLYWOOD
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: isMobile
              ? "clamp(36px, 11vw, 60px)"
              : "clamp(52px, 8vw, 90px)",
            fontWeight: 900,
            color: COLORS.gold,
            lineHeight: 0.95,
            letterSpacing: "-0.01em",
            marginBottom: 14,
            textShadow: "0 2px 24px rgba(0,0,0,0.25)",
          }}
        >
          AEROCITY RESORTS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          style={{
            color: "rgba(255,255,255,0.9)",
            fontFamily: "Jost, sans-serif",
            fontWeight: 300,
            fontSize: isMobile ? 13 : 16,
            maxWidth: 520,
            marginBottom: 24,
            lineHeight: 1.7,
            padding: "0 4px",
          }}
        >
          A rare opportunity to own premium green estates near Noida
          International Airport — designed for luxury living, wellness, and
          long-term appreciation.
        </motion.p>

        {/* Search card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            background: "rgba(15,20,25,0.7)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 20,
            padding: "4px 4px 8px",
            width: "100%",
            maxWidth: 760,
            marginBottom: 20,
          }}
        >
          {/* Tabs */}
          <div
            className="hide-scrollbar"
            style={{
              display: "flex",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              marginBottom: 4,
              overflowX: "auto",
            }}
          >
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  padding: isMobile ? "9px 10px" : "12px 16px",
                  fontSize: 9,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontFamily: "Jost, sans-serif",
                  cursor: "pointer",
                  border: "none",
                  background: "transparent",
                  transition: "all 0.2s",
                  color:
                    activeTab === tab ? COLORS.gold : "rgba(255,255,255,0.45)",
                  borderBottom:
                    activeTab === tab
                      ? `2px solid ${COLORS.gold}`
                      : "2px solid transparent",
                  marginBottom: -1,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                {tab === "Farmhouses" ? (
                  <Trees size={10} />
                ) : tab === "Villas" ? (
                  <Home size={10} />
                ) : (
                  <Building2 size={10} />
                )}
                {tab}
              </button>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              gap: 8,
              padding: "4px 8px 0",
              flexWrap: isMobile ? "wrap" : "nowrap",
            }}
          >
            <input
              type="text"
              placeholder="Search near Yamuna Expressway, Dankaur..."
              style={{
                flex: isMobile ? "1 1 100%" : 1,
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
                padding: "11px 14px",
                color: "#fff",
                fontSize: 12,
                fontFamily: "Jost, sans-serif",
                outline: "none",
                minWidth: 0,
              }}
            />
            <select
              style={{
                flex: isMobile ? "1 1 calc(50% - 4px)" : "0 0 auto",
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
                padding: "11px 12px",
                color: "rgba(255,255,255,0.6)",
                fontSize: 11,
                fontFamily: "Jost, sans-serif",
                cursor: "pointer",
              }}
            >
              <option>Plot Size</option>
              <option>1000 Sq. Yards — ₹1.75 Cr</option>
              <option>1500 Sq. Yards — ₹2.62 Cr</option>
              <option>2000 Sq. Yards — ₹3.50 Cr</option>
              <option>2500 Sq. Yards — ₹4.37 Cr</option>
            </select>
            <button
              style={{
                flex: isMobile ? "1 1 calc(50% - 4px)" : "0 0 auto",
                background: COLORS.gold,
                border: "none",
                borderRadius: 12,
                padding: "11px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                fontSize: 10,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontFamily: "Jost, sans-serif",
                fontWeight: 600,
                color: COLORS.dark,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              <Search size={13} /> Search
            </button>
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          style={{
            display: "flex",
            gap: 10,
            marginBottom: 36,
            flexWrap: "wrap",
            justifyContent: "center",
            width: "100%",
            padding: "0 4px",
          }}
        >
          <a
            href={brochurePdf}
            download="Walora-Bollywood-AeroCity-Brochure.pdf"
          >
            <button
              style={{
                background: COLORS.gold,
                color: COLORS.dark,
                border: "none",
                borderRadius: 14,
                padding: isMobile ? "12px 20px" : "13px 24px",
                fontSize: 10,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontFamily: "Jost, sans-serif",
                fontWeight: 600,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              Download Brochure <ArrowRight size={12} />
            </button>
          </a>
          <Link to="/contact">
            <button
              style={{
                background: "transparent",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.4)",
                borderRadius: 14,
                padding: isMobile ? "12px 20px" : "13px 24px",
                fontSize: 10,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontFamily: "Jost, sans-serif",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Book Site Visit
            </button>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          style={{
            display: "grid",
            gridTemplateColumns: isMobile
              ? "1fr 1fr"
              : `repeat(${STATS.length}, auto)`,
            border: "1px solid rgba(255,255,255,0.1)",
            background: "rgba(0,0,0,0.35)",
            backdropFilter: "blur(10px)",
            borderRadius: 16,
            width: isMobile ? "100%" : "auto",
            overflow: "hidden",
          }}
        >
          {STATS.map((s, i) => (
            <div
              key={s.label}
              style={{
                padding: isMobile ? "14px 12px" : "20px 28px",
                textAlign: "center",
                borderRight:
                  !isMobile && i < STATS.length - 1
                    ? "1px solid rgba(255,255,255,0.08)"
                    : "none",
                borderBottom:
                  isMobile && i < 2
                    ? "1px solid rgba(255,255,255,0.08)"
                    : "none",
                borderLeft:
                  isMobile && (i === 1 || i === 3)
                    ? "1px solid rgba(255,255,255,0.08)"
                    : "none",
              }}
            >
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: isMobile ? 18 : 26,
                  fontWeight: 500,
                  color: COLORS.gold,
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  fontSize: 8,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.45)",
                  fontFamily: "Jost, sans-serif",
                  marginTop: 3,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        style={{
          position: "absolute",
          bottom: 24,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span
          style={{
            fontSize: 8,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.35)",
            fontFamily: "Jost, sans-serif",
          }}
        >
          Scroll
        </span>
        <ChevronDown size={14} color={COLORS.gold} />
      </motion.div>
    </section>
  );
};

// ─── WELCOME / ABOUT ─────────────────────────────────────────────
const Welcome = () => {
  const { isMobile, isTablet } = useBreakpoint();
  const isSmall = isMobile || isTablet;

  return (
    <section
      style={{
        padding: isSmall ? "64px 0" : "112px 0",
        background: COLORS.bgAlt,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: isMobile ? "0 16px" : "0 40px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isSmall ? "1fr" : "1fr 1fr",
            gap: isSmall ? 40 : 80,
            alignItems: "center",
          }}
        >
          {/* 👇 mobile/tablet condition hataya, ab video har screen pe dikhega */}
          <motion.div
            initial={{ opacity: 0, x: isSmall ? 0 : -50, y: isSmall ? 40 : 0 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            style={{ position: "relative" }}
          >
            <div
              className="about-video-wrap"
              style={{
                borderTopRightRadius: isMobile ? 24 : 50,
                borderBottomLeftRadius: isMobile ? 24 : 50,
                overflow: "hidden",
                position: "relative",
                zIndex: 1,
                boxShadow: "0 30px 70px rgba(26,32,44,0.18)",
              }}
            >
              <video
                src="/reel.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                style={{
                  width: "100%",
                  aspectRatio: "4 / 5", // 👈 fixed height ki jagah aspect-ratio — sab screens pe proportion same
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(26,32,44,0.28), transparent 55%)",
                  pointerEvents: "none",
                }}
              />
              {/* subtle gold border frame for polish */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  border: "1px solid rgba(212,175,55,0.25)",
                  borderTopRightRadius: isMobile ? 24 : 50,
                  borderBottomLeftRadius: isMobile ? 24 : 50,
                  pointerEvents: "none",
                }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: isSmall ? 0 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <SectionLabel>About Walora Group</SectionLabel>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: isMobile
                  ? "clamp(30px, 8vw, 44px)"
                  : "clamp(40px, 5vw, 58px)",
                fontWeight: 900,
                color: COLORS.dark,
                lineHeight: 1.1,
                marginBottom: 18,
              }}
            >
              POSITIONED AT THE
              <br />
              <span style={{ color: COLORS.gold }}>
                CENTRE OF FUTURE GROWTH
              </span>
            </h2>
            <p
              style={{
                color: "#000",
                fontFamily: "Jost, sans-serif",
                fontWeight: 300,
                fontSize: isMobile ? 14 : 15,
                lineHeight: 1.8,
                marginBottom: 14,
              }}
            >
              Located within the rapidly transforming New Noida Extension,
              Bollywood AeroCity Resorts enjoys seamless access to NCR's most
              important upcoming infrastructure and lifestyle destinations.
            </p>
            <p
              style={{
                color: "#000",
                fontFamily: "Jost, sans-serif",
                fontWeight: 300,
                fontSize: isMobile ? 14 : 15,
                lineHeight: 1.8,
                marginBottom: 28,
              }}
            >
              Among the rare approved farmhouse developments designed for
              secure, long-term luxury estate ownership — combining the
              confidence of approvals with the flexibility to create bespoke
              luxury farmhouses, villas, and wellness retreats.
            </p>

            {/* Connectivity highlights */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                marginBottom: 28,
              }}
            >
              {CONNECTIVITY.slice(0, 4).map(({ time, place }) => (
                <div
                  key={place}
                  style={{
                    borderLeft: `3px solid ${COLORS.gold}`,
                    paddingLeft: 12,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: isMobile ? 18 : 20,
                      fontWeight: 600,
                      color: COLORS.dark,
                    }}
                  >
                    {time}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: COLORS.textMuted,
                      fontFamily: "Jost, sans-serif",
                      marginTop: 2,
                      lineHeight: 1.4,
                    }}
                  >
                    {place}
                  </div>
                </div>
              ))}
            </div>

            <Link to="/about">
              <button
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 11,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontFamily: "Jost, sans-serif",
                  fontWeight: 600,
                  color: COLORS.dark,
                  background: "none",
                  border: "none",
                  borderBottom: `2px solid ${COLORS.gold}`,
                  paddingBottom: 4,
                  cursor: "pointer",
                }}
              >
                Discover The Project <ArrowRight size={13} />
              </button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ─── PROPERTIES ──────────────────────────────────────────────────
const PropertyCard = ({ property, index }) => (
  <motion.div
    className="prop-card"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    style={{
      background: "#fff",
      borderRadius: "60px 0px 60px 0px",
      overflow: "hidden",
      border: `1px solid ${COLORS.borderLight}`,
      boxShadow: "0 4px 24px rgba(45,55,72,0.06)",
      cursor: "pointer",
    }}
  >
    <div style={{ position: "relative", height: 210, overflow: "hidden" }}>
      <img
        src={property.img}
        alt={property.title}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      {property.tag && (
        <div
          style={{
            position: "absolute",
            top: 18,
            left: 14,
            background: COLORS.gold,
            color: "#fff",
            fontSize: 9,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontFamily: "Jost, sans-serif",
            fontWeight: 600,
            padding: "5px 12px",
            borderRadius: 8,
          }}
        >
          {property.tag}
        </div>
      )}
      <div
        style={{
          position: "absolute",
          top: 18,
          right: 12,
          background: "rgba(15,20,25,0.75)",
          backdropFilter: "blur(8px)",
          color: "#fff",
          fontSize: 11,
          fontFamily: "Jost, sans-serif",
          fontWeight: 600,
          padding: "5px 12px",
          borderRadius: 9,
        }}
      >
        {property.price}
      </div>
    </div>
    <div style={{ padding: "16px 20px 20px" }}>
      <div
        style={{
          fontSize: 9,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: COLORS.textMuted,
          fontFamily: "Jost, sans-serif",
          marginBottom: 4,
        }}
      >
        {property.type} · {property.area}
      </div>
      <h3
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 19,
          fontWeight: 500,
          color: COLORS.dark,
          marginBottom: 4,
        }}
      >
        {property.title}
      </h3>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 5,
          marginBottom: 12,
        }}
      >
        <MapPin size={11} color={COLORS.textMuted} />
        <span
          style={{
            fontSize: 12,
            color: COLORS.textLight,
            fontFamily: "Jost, sans-serif",
          }}
        >
          {property.location}
        </span>
      </div>
      <div
        style={{
          display: "flex",
          gap: 10,
          paddingTop: 12,
          borderTop: `1px solid ${COLORS.borderLight}`,
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: 12,
            color: COLORS.textLight,
            fontFamily: "Jost, sans-serif",
          }}
        >
          {property.beds}+ BHK
        </span>
        <span style={{ fontSize: 12, color: COLORS.textMuted }}>·</span>
        <span
          style={{
            fontSize: 12,
            color: COLORS.textLight,
            fontFamily: "Jost, sans-serif",
          }}
        >
          {property.area}
        </span>
      </div>
    </div>
  </motion.div>
);

const LuxuryProperties = () => {
  const { isMobile, isTablet } = useBreakpoint();
  const [active, setActive] = useState("All");
  const filtered =
    active === "All"
      ? PROPERTIES
      : PROPERTIES.filter((p) =>
          p.type.toLowerCase().includes(active.toLowerCase().replace(/s$/, "")),
        );
  const cols = isMobile ? 1 : isTablet ? 2 : 3;

  return (
    <section
      style={{
        padding: isMobile ? "64px 0" : "112px 0",
        background: COLORS.bg,
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: isMobile ? "0 16px" : "0 40px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: isMobile ? "flex-start" : "flex-end",
            marginBottom: 28,
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? 12 : 0,
          }}
        >
          <div>
            <SectionLabel>Available Plots</SectionLabel>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: isMobile
                  ? "clamp(26px, 7vw, 40px)"
                  : "clamp(36px, 5vw, 52px)",
                fontWeight: 550,
                color: COLORS.dark,
                lineHeight: 1.1,
              }}
            >
              BOLLYWOOD AEROCITY
              <br />
              <span style={{ color: COLORS.gold }}>FARM ESTATES</span>
            </h2>
          </div>
          <Link
            to="/properties"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 11,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: COLORS.dark,
              fontFamily: "Jost, sans-serif",
              fontWeight: 500,
              textDecoration: "none",
              borderBottom: `1.5px solid ${COLORS.gold}`,
              paddingBottom: 3,
            }}
          >
            View All Plots <ArrowRight size={12} />
          </Link>
        </div>

        <div
          className="hide-scrollbar"
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 28,
            overflowX: "auto",
            paddingBottom: 4,
          }}
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              style={{
                padding: "9px 16px",
                fontSize: 10,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontFamily: "Jost, sans-serif",
                fontWeight: 500,
                cursor: "pointer",
                border: active === f ? "none" : `1.5px solid ${COLORS.border}`,
                borderRadius: 10,
                background: active === f ? COLORS.gold : "transparent",
                color: active === f ? "#fff" : COLORS.textLight,
                transition: "all 0.2s",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gap: isMobile ? 16 : 24,
          }}
        >
          {filtered.map((prop, i) => (
            <PropertyCard key={prop.id} property={prop} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── SERVICES ────────────────────────────────────────────────────
const Services = () => {
  const { isMobile, isTablet } = useBreakpoint();
  const cols = isMobile ? 1 : isTablet ? 2 : 4;

  return (
    <section
      style={{
        padding: isMobile ? "64px 0" : "112px 0",
        background: COLORS.dark,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: `linear-gradient(to right, transparent, ${COLORS.gold}55, transparent)`,
        }}
      />
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: isMobile ? "0 16px" : "0 40px",
        }}
      >
        <div style={{ marginBottom: 40 }}>
          <SectionLabel light>What We Offer</SectionLabel>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: isMobile
                ? "clamp(26px, 7vw, 40px)"
                : "clamp(36px, 5vw, 52px)",
              fontWeight: 600,
              color: "#fff",
              lineHeight: 1.1,
            }}
          >
            OUR SIGNATURE SERVICES
          </h2>
        </div>
        <Link to="/service">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              gap: 14,
            }}
          >
            {SERVICES.map((srv, i) => (
              <motion.div
                key={srv.title}
                className="srv-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{
                  position: "relative",
                  height: isMobile ? 280 : isTablet ? 360 : 420,
                  borderRadius: "50px 0px 50px 0px",
                  overflow: "hidden",
                  cursor: "pointer",
                }}
              >
                <img
                  src={srv.image}
                  alt={srv.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  className="srv-overlay"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(15,20,25,0.9) 0%, rgba(15,20,25,0.2) 60%, transparent 100%)",
                    transition: "background 0.4s",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 40,
                    fontWeight: 300,
                    color: "rgba(255,255,255,0.08)",
                  }}
                >
                  0{i + 1}
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: isMobile ? 16 : 20,
                  }}
                >
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: "0.3em",
                      textTransform: "uppercase",
                      color: COLORS.gold,
                      fontFamily: "Jost, sans-serif",
                      marginBottom: 4,
                    }}
                  >
                    {srv.subtitle}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: isMobile ? 20 : 22,
                      fontWeight: 500,
                      color: "#fff",
                      marginBottom: 6,
                    }}
                  >
                    {srv.title}
                  </h3>
                  <p
                    className="srv-desc"
                    style={{
                      fontSize: 12,
                      fontFamily: "Jost, sans-serif",
                      color: "rgba(255,255,255,0.6)",
                      lineHeight: 1.7,
                      marginBottom: 8,
                    }}
                  >
                    {srv.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Link>
      </div>
    </section>
  );
};

// ─── FEATURES ────────────────────────────────────────────────────
const Features = () => {
  const { isMobile, isTablet } = useBreakpoint();
  const cols = isMobile ? 1 : isTablet ? 2 : 3;

  return (
    <section
      style={{
        padding: isMobile ? "64px 0" : "112px 0",
        background: COLORS.bgAlt,
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: isMobile ? "0 16px" : "0 40px",
        }}
      >
        <div style={{ marginBottom: 40 }}>
          <SectionLabel>Why Choose Us</SectionLabel>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: isMobile
                ? "clamp(26px, 7vw, 40px)"
                : "clamp(36px, 5vw, 52px)",
              fontWeight: 900,
              color: COLORS.dark,
              lineHeight: 1.1,
            }}
          >
            BOLLYWOOD AEROCITY{" "}
            <span style={{ color: COLORS.gold }}>ADVANTAGE</span>
          </h2>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gap: isMobile ? 14 : 20,
          }}
        >
          {FEATURES.map((feat, i) => (
            <motion.div
              key={feat.title}
              className="feat-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{
                padding: isMobile ? "24px 20px" : "32px 28px",
                borderRadius: "50px 0px 50px 0px",
                background: i % 2 === 1 ? COLORS.dark : COLORS.bg,
                border: `1px solid ${i % 2 === 1 ? "rgba(212,175,55,0.15)" : COLORS.borderLight}`,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background:
                    i % 2 === 1
                      ? "rgba(212,175,55,0.1)"
                      : "rgba(212,175,55,0.08)",
                  border: "1px solid rgba(212,175,55,0.2)",
                  marginBottom: 16,
                }}
              >
                <feat.icon size={18} color={COLORS.gold} />
              </div>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 20,
                  fontWeight: 500,
                  color: i % 2 === 1 ? "#fff" : COLORS.dark,
                  marginBottom: 8,
                }}
              >
                {feat.title}
              </h3>
              <p
                style={{
                  fontSize: 13,
                  fontFamily: "Jost, sans-serif",
                  fontWeight: 300,
                  lineHeight: 1.7,
                  color:
                    i % 2 === 1 ? "rgba(255,255,255,0.55)" : COLORS.textLight,
                }}
              >
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── WHY INVEST ──────────────────────────────────────────────────
const WhyInvest = () => {
  const { isMobile } = useBreakpoint();
  const cols = isMobile ? 1 : 3;

  return (
    <section
      style={{
        position: "relative",
        padding: isMobile ? "64px 0" : "112px 0",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0 }}>
        <img
          src="https://i.pinimg.com/736x/66/44/86/6644866656831f9dea8984010d71051b.jpg"
          alt="Aerial Farm Estate"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(15,20,25,0.88)",
          }}
        />
      </div>
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: 1280,
          margin: "0 auto",
          padding: isMobile ? "0 16px" : "0 40px",
        }}
      >
        <div style={{ marginBottom: 40 }}>
          <SectionLabel light>Investment Opportunity</SectionLabel>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: isMobile
                ? "clamp(26px, 7vw, 40px)"
                : "clamp(36px, 5vw, 52px)",
              fontWeight: 900,
              color: "#fff",
              lineHeight: 1.1,
            }}
          >
            DELHI NCR'S NEXT
            <br />
            <span style={{ color: COLORS.gold }}>BIG GROWTH NUCLEUS</span>
          </h2>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gap: isMobile ? 14 : 18,
          }}
        >
          {INVESTMENTS.map((inv, i) => (
            <motion.div
              key={inv.title}
              className="inv-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{
                border: "1px solid rgba(212,175,55,0.2)",
                borderRadius: "50px 0px 50px 0px",
                padding: isMobile ? "24px 20px" : "32px 28px",
                backdropFilter: "blur(8px)",
                background: "rgba(255,255,255,0.03)",
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 11,
                  background: "rgba(212,175,55,0.12)",
                  border: "1px solid rgba(212,175,55,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 18,
                }}
              >
                <inv.icon size={17} color={COLORS.gold} />
              </div>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 20,
                  fontWeight: 500,
                  color: "#fff",
                  marginBottom: 16,
                }}
              >
                {inv.title}
              </h3>
              <div style={{ marginBottom: 12 }}>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: isMobile ? 30 : 38,
                    fontWeight: 300,
                    color: COLORS.gold,
                    lineHeight: 1,
                  }}
                >
                  {inv.stat}
                </div>
                <div
                  style={{
                    fontSize: 9,
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.35)",
                    fontFamily: "Jost, sans-serif",
                    marginTop: 5,
                  }}
                >
                  {inv.statLabel}
                </div>
              </div>
              <p
                style={{
                  fontSize: 13,
                  fontFamily: "Jost, sans-serif",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.7,
                }}
              >
                {inv.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── GALLERY ─────────────────────────────────────────────────────
const Gallery = () => {
  const { isMobile, isTablet } = useBreakpoint();

  return (
    <section
      style={{
        padding: isMobile ? "64px 0" : "112px 0",
        background: COLORS.bgAlt,
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: isMobile ? "0 16px" : "0 40px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: isMobile ? "flex-start" : "flex-end",
            marginBottom: 32,
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? 10 : 0,
          }}
        >
          <div>
            <SectionLabel>Visual Journey</SectionLabel>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: isMobile
                  ? "clamp(26px, 7vw, 40px)"
                  : "clamp(36px, 5vw, 52px)",
                fontWeight: 900,
                color: COLORS.dark,
                lineHeight: 1.1,
              }}
            >
              WHERE LUXURY MEETS
              <br />
              <span style={{ color: COLORS.gold }}>NATURE'S BEAUTY</span>
            </h2>
          </div>
          <Link
            to="/gallery"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 11,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: COLORS.dark,
              fontFamily: "Jost, sans-serif",
              fontWeight: 500,
              textDecoration: "none",
              borderBottom: `1.5px solid ${COLORS.gold}`,
              paddingBottom: 3,
            }}
          >
            Full Gallery <ArrowRight size={12} />
          </Link>
        </div>

        {isMobile ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {GALLERY_ITEMS.map((item, i) => (
              <motion.div
                key={i}
                className="gal-item"
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{
                  position: "relative",
                  borderRadius: 14,
                  overflow: "hidden",
                  cursor: "pointer",
                  height: 200,
                }}
              >
                <img
                  src={item.img}
                  alt={item.label}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  className="gal-overlay"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(26,32,44,0.55)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ZoomIn
                    size={22}
                    color={COLORS.gold}
                    style={{ marginBottom: 8 }}
                  />
                  <span
                    style={{
                      color: "#fff",
                      fontSize: 10,
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                      fontFamily: "Jost, sans-serif",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : isTablet ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              gridAutoRows: "200px",
            }}
          >
            {GALLERY_ITEMS.map((item, i) => (
              <motion.div
                key={i}
                className="gal-item"
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{
                  position: "relative",
                  borderRadius: 14,
                  overflow: "hidden",
                  cursor: "pointer",
                  gridColumn: item.span === "col-span-2" ? "span 2" : "span 1",
                }}
              >
                <img
                  src={item.img}
                  alt={item.label}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  className="gal-overlay"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(26,32,44,0.55)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ZoomIn
                    size={22}
                    color={COLORS.gold}
                    style={{ marginBottom: 8 }}
                  />
                  <span
                    style={{
                      color: "#fff",
                      fontSize: 10,
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                      fontFamily: "Jost, sans-serif",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gridAutoRows: "200px",
              gap: 14,
            }}
          >
            {GALLERY_ITEMS.map((item, i) => (
              <motion.div
                key={i}
                className="gal-item"
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{
                  position: "relative",
                  borderRadius: 16,
                  overflow: "hidden",
                  cursor: "pointer",
                  gridRow: item.span === "row-span-2" ? "span 2" : "span 1",
                  gridColumn: item.span === "col-span-2" ? "span 2" : "span 1",
                }}
              >
                <img
                  src={item.img}
                  alt={item.label}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  className="gal-overlay"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(26,32,44,0.55)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ZoomIn
                    size={22}
                    color={COLORS.gold}
                    style={{ marginBottom: 8 }}
                  />
                  <span
                    style={{
                      color: "#fff",
                      fontSize: 10,
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                      fontFamily: "Jost, sans-serif",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

// ─── TESTIMONIALS ────────────────────────────────────────────────
const Testimonials = () => {
  const { isMobile } = useBreakpoint();
  const [current, setCurrent] = useState(0);
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const t = TESTIMONIALS[current];

  return (
    <section
      style={{
        padding: isMobile ? "64px 0" : "112px 0",
        background: COLORS.bg,
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: isMobile ? "0 16px" : "0 40px",
        }}
      >
        <div style={{ marginBottom: 40 }}>
          <SectionLabel>Client Stories</SectionLabel>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: isMobile
                ? "clamp(26px, 7vw, 40px)"
                : "clamp(36px, 5vw, 52px)",
              fontWeight: 900,
              color: COLORS.dark,
              lineHeight: 1.1,
            }}
          >
            WORDS FROM OUR
            <br />
            <span style={{ color: COLORS.gold }}>VALUED CLIENTS</span>
          </h2>
        </div>

        <div
          style={{
            display: "flex",
            gap: isMobile ? 24 : 64,
            alignItems: "center",
            maxWidth: 1080,
            margin: "0 auto",
            flexDirection: isMobile ? "column" : "row",
          }}
        >
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{ position: "relative", flexShrink: 0 }}
          >
            <div
              style={{
                width: isMobile ? 120 : 192,
                height: isMobile ? 144 : 224,
                borderRadius: 20,
                overflow: "hidden",
              }}
            >
              <img
                src={t.image}
                alt={t.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div
              style={{
                position: "absolute",
                bottom: -10,
                right: -10,
                width: "100%",
                height: "100%",
                borderRadius: 20,
                border: `1.5px solid ${COLORS.border}`,
              }}
            />
          </motion.div>

          <div style={{ flex: 1, width: "100%" }}>
            <Quote
              size={28}
              color={`${COLORS.gold}44`}
              style={{ marginBottom: 10 }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <p
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontSize: isMobile ? 15 : 20,
                    fontWeight: 300,
                    color: COLORS.dark,
                    lineHeight: 1.6,
                    marginBottom: 18,
                  }}
                >
                  "{t.text}"
                </p>
                <div style={{ display: "flex", gap: 3, marginBottom: 8 }}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      fill={COLORS.gold}
                      color={COLORS.gold}
                    />
                  ))}
                </div>
                <div
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontWeight: 500,
                    fontSize: 13,
                    color: COLORS.dark,
                  }}
                >
                  {t.name}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: COLORS.textMuted,
                    fontFamily: "Jost, sans-serif",
                    marginTop: 3,
                  }}
                >
                  {t.role}
                </div>
              </motion.div>
            </AnimatePresence>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginTop: 22,
              }}
            >
              <button
                onClick={prev}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 9,
                  border: `1.5px solid ${COLORS.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  background: "transparent",
                }}
              >
                <ChevronLeft size={14} color={COLORS.textLight} />
              </button>
              <div style={{ display: "flex", gap: 7 }}>
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    style={{
                      height: 4,
                      width: i === current ? 26 : 14,
                      borderRadius: 4,
                      background: i === current ? COLORS.gold : COLORS.border,
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.3s",
                    }}
                  />
                ))}
              </div>
              <button
                onClick={next}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 9,
                  border: `1.5px solid ${COLORS.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  background: "transparent",
                }}
              >
                <ChevronRight size={14} color={COLORS.textLight} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── CTA / PRICING ───────────────────────────────────────────────
const CTA = () => {
  const { isMobile } = useBreakpoint();

  return (
    <section
      style={{
        position: "relative",
        padding: isMobile ? "56px 16px" : "48px 40px",
        overflow: "hidden",
        borderRadius: isMobile ? 14 : 20,
        margin: isMobile ? "24px 12px" : "40px 60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        minHeight: isMobile ? 360 : "auto",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1400&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "inherit",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(10,15,20,0.6) 0%, rgba(10,15,20,0.75) 50%, rgba(10,15,20,0.85) 100%)",
          borderRadius: "inherit",
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 880,
          margin: "0 auto",
          width: "100%",
          padding: "0 4px",
        }}
      >
        <p
          style={{
            fontSize: "clamp(0.65rem, 2vw, 0.875rem)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(212,175,100,0.85)",
            fontFamily: "Cormorant Garamond, serif",
            fontWeight: 600,
            margin: 0,
            marginBottom: "clamp(0.75rem, 2vh, 1.5rem)",
          }}
        >
          Begin Your Journey
        </p>

        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: isMobile
              ? "clamp(2rem, 8vw, 3.5rem)"
              : "clamp(2.5rem, 6vw, 4rem)",
            fontWeight: 700,
            color: "#fff",
            lineHeight: 1.1,
            margin: 0,
            marginBottom: "clamp(1rem, 2vh, 1.5rem)",
            letterSpacing: "-0.01em",
          }}
        >
          BOLLYWOOD <span style={{ color: "#D4AF64" }}>AEROCITY RESORTS</span>
        </h2>

        <div
          style={{
            width: "clamp(40px, 8vw, 80px)",
            height: 2,
            background: "linear-gradient(90deg, #D4AF64, rgba(212,175,100,0))",
            margin: "0 auto clamp(1.5rem, 3vh, 2.5rem)",
          }}
        />

        {/* Pricing Grid — from brochure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
            gap: "clamp(0.55rem, 2vw, 1.5rem)",
            marginBottom: "clamp(2rem, 4vh, 3rem)",
            padding: "clamp(1.25rem, 3vw, 2rem)",
            background: "rgba(13,18,27,0.5)",
            backdropFilter: "blur(8px)",
            borderRadius: "4px",
            border: "1px solid rgba(212,175,100,0.15)",
          }}
        >
          {[
            {
              yards: "1000 Sq. Yards",
              perYard: "₹17,500 / Yard",
              price: "₹1,75,00,000",
              label: "1 Cr 75 Lakh",
            },
            {
              yards: "1500 Sq. Yards",
              perYard: "₹17,500 / Yard",
              price: "₹2,62,50,000",
              label: "2 Cr 62.5 Lakh",
            },
            {
              yards: "2000 Sq. Yards",
              perYard: "₹17,500 / Yard",
              price: "₹3,50,00,000",
              label: "3 Cr 50 Lakh",
            },
            {
              yards: "2500 Sq. Yards",
              perYard: "₹17,500 / Yard",
              price: "₹4,37,50,000",
              label: "4 Cr 37.5 Lakh",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: "clamp(0.75rem, 1.5vw, 1.25rem)",
                borderRadius: "2px",
                border: "1px solid rgba(212,175,100,0.1)",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  "rgba(212,175,100,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <p
                style={{
                  fontSize: "clamp(0.65rem, 1.25vw, 0.75rem)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "rgba(212,175,100,0.7)",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                  margin: 0,
                  marginBottom: "0.4rem",
                }}
              >
                {item.yards}
              </p>
              <p
                style={{
                  fontSize: "clamp(0.65rem, 1.25vw, 0.75rem)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.6)",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                  margin: 0,
                  marginBottom: "0.4rem",
                }}
              >
                {item.perYard}
              </p>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
                  fontWeight: 600,
                  color: "#D4AF64",
                  margin: 0,
                  marginBottom: "0.35rem",
                  lineHeight: 1.2,
                }}
              >
                {item.price}
              </h3>
              <p
                style={{
                  fontSize: "0.8rem",
                  color: "rgba(255,255,255,0.6)",
                  fontFamily: "'Jost', sans-serif",
                  margin: 0,
                }}
              >
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: "clamp(0.75rem, 2vw, 1.5rem)",
            flexWrap: "wrap",
            justifyContent: "center",
            width: "100%",
          }}
        >
          <Link to="/properties" style={{ textDecoration: "none" }}>
            <button
              style={{
                background: "linear-gradient(135deg, #D4AF64, #e0c191)",
                color: "#0a0f14",
                border: "none",
                borderRadius: "3px",
                padding: "clamp(0.8rem, 2vw, 1rem) clamp(1.5rem, 4vw, 2rem)",
                fontSize: "clamp(0.7rem, 1.5vw, 0.875rem)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 700,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.75rem",
                transition: "all 0.3s ease",
                boxShadow: "0 8px 24px rgba(212,175,100,0.2)",
                width: isMobile ? "100%" : "auto",
              }}
            >
              Explore Plots <ArrowRight size={16} strokeWidth={2.5} />
            </button>
          </Link>
          <Link to="/contact" style={{ textDecoration: "none" }}>
            <button
              style={{
                background: "transparent",
                color: "#fff",
                border: "1.5px solid rgba(255,255,255,0.35)",
                borderRadius: "3px",
                padding: "clamp(0.8rem, 2vw, 1rem) clamp(1.5rem, 4vw, 2rem)",
                fontSize: "clamp(0.7rem, 1.5vw, 0.875rem)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 600,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.75rem",
                transition: "all 0.3s ease",
                width: isMobile ? "100%" : "auto",
              }}
            >
              <Calendar size={16} strokeWidth={2} /> Book Site Visit
            </button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

// ─── CONTACT ─────────────────────────────────────────────────────
const Contact = () => {
  const { isMobile, isTablet } = useBreakpoint();
  const isSmall = isMobile || isTablet;

  return (
    <section
      style={{
        padding: isMobile ? "64px 0" : "112px 0",
        background: COLORS.bgAlt,
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: isMobile ? "0 16px" : "0 40px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isSmall ? "1fr" : "1fr 1fr",
            gap: isMobile ? 40 : 80,
          }}
        >
          <div>
            <SectionLabel>Get In Touch</SectionLabel>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: isMobile
                  ? "clamp(26px, 7vw, 40px)"
                  : "clamp(36px, 5vw, 52px)",
                fontWeight: 900,
                color: COLORS.dark,
                lineHeight: 1.1,
                marginBottom: 12,
              }}
            >
              LET'S FIND YOUR
              <br />
              <span style={{ color: COLORS.gold }}>Perfect Estate</span>
            </h2>
            <p
              style={{
                fontSize: isMobile ? 14 : 18,
                fontFamily: "Jost, sans-serif",
                fontWeight: 300,
                color: COLORS.textLight,
                lineHeight: 1.8,
                marginBottom: 28,
              }}
            >
              Our luxury real estate consultants are available 7 days a week to
              guide you through Bollywood AeroCity Resorts.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {[
                { icon: Phone, label: "Phone", val: "+91 9654005400" },
                { icon: Mail, label: "Email", val: "info@waloragroup.com" },
                {
                  icon: MapPin,
                  label: "Location",
                  val: "Village Sarakpur, G.B. Nagar, Near Dankaur, Yamuna Expressway Region, India",
                },
              ].map(({ icon: Icon, label, val }) => (
                <div
                  key={label}
                  style={{ display: "flex", alignItems: "flex-start", gap: 12 }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 11,
                      border: `1.5px solid ${COLORS.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      background: COLORS.bg,
                    }}
                  >
                    <Icon size={14} color={COLORS.textLight} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 9,
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: COLORS.textMuted,
                        fontFamily: "Jost, sans-serif",
                        marginBottom: 2,
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: COLORS.dark,
                        fontFamily: "Jost, sans-serif",
                      }}
                    >
                      {val}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: isSmall ? 0 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
              background: COLORS.bg,
              borderRadius: 20,
              border: `1px solid ${COLORS.borderLight}`,
              padding: isMobile ? 20 : 36,
            }}
          >
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 22,
                fontWeight: 500,
                color: COLORS.dark,
                marginBottom: 22,
              }}
            >
              Send an Enquiry
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                marginBottom: 10,
              }}
            >
              {["Full Name", "Phone Number"].map((ph) => (
                <input
                  key={ph}
                  type="text"
                  placeholder={ph}
                  style={{
                    border: `1.5px solid ${COLORS.border}`,
                    borderRadius: 11,
                    padding: "12px 13px",
                    fontSize: 12,
                    color: COLORS.dark,
                    fontFamily: "Jost, sans-serif",
                    background: "#fff",
                    outline: "none",
                    width: "100%",
                    minWidth: 0,
                  }}
                />
              ))}
            </div>
            <input
              type="email"
              placeholder="Email Address"
              style={{
                border: `1.5px solid ${COLORS.border}`,
                borderRadius: 11,
                padding: "12px 13px",
                fontSize: 12,
                color: COLORS.dark,
                fontFamily: "Jost, sans-serif",
                background: "#fff",
                outline: "none",
                width: "100%",
                display: "block",
                marginBottom: 10,
              }}
            />
            <select
              style={{
                border: `1.5px solid ${COLORS.border}`,
                borderRadius: 11,
                padding: "12px 13px",
                fontSize: 12,
                color: COLORS.textLight,
                fontFamily: "Jost, sans-serif",
                background: "#fff",
                width: "100%",
                display: "block",
                marginBottom: 10,
              }}
            >
              <option>I'm interested in...</option>
              <option>1000 Sq. Yard Plot — ₹1.75 Cr</option>
              <option>1500 Sq. Yard Plot — ₹2.62 Cr</option>
              <option>2000 Sq. Yard Plot — ₹3.50 Cr</option>
              <option>2500 Sq. Yard Plot — ₹4.37 Cr</option>
            </select>
            <textarea
              placeholder="Tell us about your requirements..."
              rows={isMobile ? 3 : 4}
              style={{
                border: `1.5px solid ${COLORS.border}`,
                borderRadius: 11,
                padding: "12px 13px",
                fontSize: 12,
                color: COLORS.dark,
                fontFamily: "Jost, sans-serif",
                background: "#fff",
                outline: "none",
                width: "100%",
                resize: "none",
                display: "block",
                marginBottom: 18,
              }}
            />
            <button
              style={{
                width: "100%",
                background: COLORS.gold,
                color: "#fff",
                border: "none",
                borderRadius: 12,
                padding: "14px",
                fontSize: 11,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontFamily: "Jost, sans-serif",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 9,
              }}
            >
              Submit Enquiry <ArrowRight size={13} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ─── APP ─────────────────────────────────────────────────────────
export default function App() {
  return (
    <div style={{ fontFamily: "Jost, sans-serif", background: COLORS.bg }}>
      <GlobalStyles />
      {/* <Navbar /> */}
      <Hero />
      <Welcome />
      <LuxuryProperties />
      <Services />
      <Features />
      <WhyInvest />
      <Gallery />
      <Testimonials />
      <CTA />
      <Contact />
      {/* <Footer /> */}
    </div>
  );
}
