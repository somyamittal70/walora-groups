import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import img1 from "../assets/about/img1.jpeg";
import img2 from "../assets/about/img2.jpeg";
import img3 from "../assets/about/img3.png";
import {
  Home,
  MapPin,
  Lock,
  Leaf,
  Sparkles,
  HeadphonesIcon,
  ArrowRight,
  Star,
  Globe,
  Shield,
  Award,
  PhoneCall,
  CalendarDays,
  ChevronRight,
  Zap,
  Trees,
  Building2,
  Car,
  Dumbbell,
  Flame,
} from "lucide-react";
import { Link } from "react-router-dom";

// ── Amenity cards for "Our Story / Experiences" section ──
const storyCards = [
  {
    img: img1,
    dividerColor: "#ca6077",
    desc: "Safe and comfortable girls hostel with modern amenities, hygienic living spaces, Wi-Fi connectivity, nutritious meals, and 24/7 security. Designed to provide a secure and welcoming environment for students pursuing academic excellence.",
  },
  {
    img: img2,
    dividerColor: "#001737",
    desc: "Premium boys hostel offering fully furnished rooms, high-speed internet, power backup, study-friendly spaces, and modern facilities. A perfect residence for students seeking comfort, convenience, and a productive lifestyle near campus.",
  },
  {
    img: img3,
    dividerColor: "#052d5c",
    desc: "Valiant Residency provides secure and affordable student accommodation with spacious rooms, clean surroundings, advanced security systems, and essential amenities. Experience a home-away-from-home designed for academic success and personal growth.",
  },
];

/* ── fonts ── */
const FF_HEAD = {
  fontFamily: "'Cormorant Garamond', Georgia, serif",
  fontWeight: 600,
};
const FF_BODY = { fontFamily: "'Jost', sans-serif" };

/* ── SVG Social Icons (no lucide for social media) ── */
function FacebookSVG() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function InstagramSVG() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
function GlobeSVG() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

/* ── FadeUp ── */
function FadeUp({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ── Eyebrow ── */
function Eyebrow({ children, light = false }) {
  return (
    <span
      style={{ ...FF_BODY, color: light ? "#e9d06e" : "#d4af37" }}
      className="inline-block text-[0.65rem] font-semibold tracking-[0.22em] uppercase mb-2"
    >
      {children}
    </span>
  );
}

/* ── Gold Divider ── */
function Divider({ center = false }) {
  return (
    <div
      className={`w-14 h-[2px] bg-[#D4AF37] my-3 ${center ? "mx-auto" : ""}`}
    />
  );
}

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden bg-[#faf8f4] text-[#2d3748]">
      {/* ════ HERO ════ */}
      <section className="relative flex items-center justify-center text-center min-h-[100svh] px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=85"
            alt=""
            className="w-full h-full object-cover block"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg,rgba(5,5,10,.88) 0%,rgba(18,22,31,.72) 50%,rgba(5,5,10,.82) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20">
          <FadeUp delay={0.05}>
            <Eyebrow light>Est. 2004 · Luxury Farm Estates · NCR</Eyebrow>
          </FadeUp>

          <FadeUp delay={0.18}>
            <h1
              style={{
                ...FF_HEAD,
                fontSize: "clamp(2.2rem,6vw,4.6rem)",
                letterSpacing: ".04em",
                textTransform: "uppercase",
                lineHeight: 1,
              }}
              className="text-white mt-2 mb-5 max-w-4xl"
            >
              INVEST IN
              <br />
              YOUR FUTURE
              <br />
              <span style={{ color: "#D4AF37", textTransform: "none" }}>
                &amp; Legacy
              </span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.28}>
            <Divider center />
          </FadeUp>

          <FadeUp delay={0.3}>
            <p
              style={FF_BODY}
              className="text-[0.88rem] sm:text-[0.9rem] leading-[1.82] text-[rgba(255,255,255,0.7)] max-w-[460px] text-center mx-auto px-2"
            >
              A rare opportunity to own premium green farm estates along NCR's
              most promising future infrastructure corridor — Yamuna Expressway
              Region, near Noida International Airport.
            </p>
          </FadeUp>

          <FadeUp delay={0.42}>
            <div className="flex justify-center gap-3 flex-wrap mt-7">
              <Link to="/properties">
                <motion.button
                  style={FF_BODY}
                  className="inline-flex items-center gap-2 px-5 sm:px-7 py-3 bg-[#d4af37] text-white text-[0.75rem] sm:text-[0.78rem] font-semibold tracking-[0.1em] uppercase rounded-full border-none cursor-pointer"
                  whileHover={{ scale: 1.04, backgroundColor: "#e9d06e" }}
                  whileTap={{ scale: 0.97 }}
                >
                  <ChevronRight size={14} /> Explore Estates
                </motion.button>
              </Link>
              <Link to="/gallery">
                <motion.button
                  style={{
                    ...FF_BODY,
                    background: "rgba(255,255,255,0.08)",
                    backdropFilter: "blur(8px)",
                  }}
                  className="inline-flex items-center gap-2 px-5 sm:px-7 py-3 text-[rgba(255,255,255,0.85)] text-[0.75rem] sm:text-[0.78rem] font-medium tracking-[0.07em] rounded-full cursor-pointer border border-[rgba(255,255,255,0.22)]"
                  whileHover={{
                    scale: 1.04,
                    backgroundColor: "rgba(255,255,255,0.16)",
                    color: "#fff",
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  Visit Our Gallery
                </motion.button>
              </Link>
            </div>
          </FadeUp>

          <FadeUp delay={0.55}>
            <div className="flex justify-center items-center gap-3 sm:gap-6 flex-wrap mt-8">
              {[
                { Icon: Star, text: "4.9 / 5 Investor Rating", fill: true },
                { Icon: Globe, text: "YEIDA Approved", fill: false },
                { Icon: Award, text: "Best Farm Estate 2024", fill: false },
              ].map(({ Icon, text, fill }, i) => (
                <div
                  key={i}
                  className="flex items-center gap-[0.4rem]"
                  style={{
                    ...FF_BODY,
                    fontSize: "0.68rem",
                    fontWeight: 500,
                    color: "#fff",
                    letterSpacing: "0.05em",
                  }}
                >
                  <span className="w-1 h-1 rounded-full bg-[#D4AF37] inline-block" />
                  <Icon
                    size={13}
                    color="#D4AF37"
                    fill={fill ? "#D4AF37" : "none"}
                  />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ════ WHY CHOOSE US ════ */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-28">
        <FadeUp className="text-center mb-10 sm:mb-14">
          <Eyebrow>Why Choose Us</Eyebrow>
          <Divider center />
          <h2
            style={{
              ...FF_HEAD,
              fontSize: "clamp(1.6rem,4vw,3.2rem)",
              textTransform: "uppercase",
              letterSpacing: ".06em",
              lineHeight: 1.05,
            }}
            className="text-[#2D3748]"
          >
            THE WALORA DIFFERENCE —<br className="hidden sm:block" />
            FELT FROM THE VERY FIRST MOMENT.
          </h2>
          <p
            style={FF_BODY}
            className="text-[0.88rem] text-[#8899aa] mt-3 max-w-[440px] mx-auto leading-[1.74]"
          >
            We don't just sell plots. We hand you a life rooted in nature,
            secured by approvals, and built for generational wealth.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {[
            {
              Icon: MapPin,
              title: "Prime NCR Location",
              desc: "Village Sarakpur, G.B. Nagar — 15 mins from Noida International Airport, 5 mins from New Noida, and right on the Yamuna Expressway corridor.",
              tag: "Location",
            },
            {
              Icon: Trees,
              title: "Green Farm Estates",
              desc: "Every estate is enveloped by lush mango and guava orchards — offering you a premium nature-integrated living experience in the heart of NCR.",
              tag: "Nature",
            },
            {
              Icon: Lock,
              title: "Gated & Secure",
              desc: "24/7 CCTV surveillance, trained security guards, and boundary walls around the entire development for complete peace of mind.",
              tag: "Secure",
            },
            {
              Icon: Zap,
              title: "Government Approved",
              desc: "Strong construction allowed with government electricity provision, wide internal RCC roads, and organized gated estate planning — fully legal.",
              tag: "Approved",
            },
            {
              Icon: Building2,
              title: "Film City Advantage",
              desc: "Adjacent to YEIDA's 1,000-acre Noida International Film City — North India's largest Bollywood hub — driving massive property appreciation.",
              tag: "Growth",
            },
            {
              Icon: HeadphonesIcon,
              title: "Dedicated Support",
              desc: "Our estate advisors are with you from site visit to final handover — ensuring a smooth, transparent, and fully guided investment journey.",
              tag: "Always On",
            },
          ].map((c, i) => (
            <FadeUp key={i} delay={i * 0.08}>
              <motion.div
                className="bg-[#f7fafc] border border-[rgba(212,175,55,0.16)] rounded-[4px_48px_4px_48px] p-5 sm:p-7 text-left shadow-[0_4px_28px_rgba(45,55,72,0.07)] flex flex-col h-full cursor-default"
                whileHover={{
                  y: -8,
                  boxShadow: "0 24px 56px rgba(212,175,55,0.16)",
                  borderColor: "rgba(212,175,55,0.38)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
              >
                <div className="flex items-center justify-between mb-4 sm:mb-5">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-[12px] bg-[rgba(212,175,55,0.1)] border border-[rgba(212,175,55,0.16)] flex items-center justify-center flex-shrink-0">
                    <c.Icon size={18} color="#D4AF37" strokeWidth={1.5} />
                  </div>
                  <span
                    style={FF_BODY}
                    className="text-[0.55rem] sm:text-[0.58rem] font-semibold tracking-[0.14em] uppercase text-[#d4af37] bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.16)] rounded-full px-2 sm:px-3 py-1"
                  >
                    {c.tag}
                  </span>
                </div>
                <h3
                  style={{
                    ...FF_HEAD,
                    textTransform: "uppercase",
                    letterSpacing: ".08em",
                    fontSize: "clamp(0.9rem,2vw,1.05rem)",
                  }}
                  className="text-[#2d3748] mb-2"
                >
                  {c.title}
                </h3>
                <p
                  style={FF_BODY}
                  className="text-[0.82rem] sm:text-[0.84rem] leading-[1.75] text-[#8899aa] flex-1"
                >
                  {c.desc}
                </p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ════ OUR PHILOSOPHY ════ */}
      <section className="bg-[#f7fafc]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-center">
          {/* Image col */}
          <FadeUp delay={0} className="relative">
            <div className="relative">
              <div className="absolute -top-4 -left-4 right-4 bottom-4 rounded-[4px_80px_80px_80px] border border-[rgba(212,175,55,0.22)] pointer-events-none z-0" />
              <div className="relative z-10 rounded-[4px_72px_72px_72px] overflow-hidden shadow-[0_24px_64px_rgba(45,55,72,0.16)]">
                <img
                  src="https://plus.unsplash.com/premium_photo-1778948816245-921a3447f991?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDY0fHx8ZW58MHx8fHx8"
                  alt="Luxury farm estate"
                  className="block w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  style={{ height: "clamp(280px,50vw,520px)" }}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top,rgba(10,10,10,0.38) 0%,transparent 50%)",
                  }}
                />
                <span
                  style={FF_BODY}
                  className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 bg-[#d4af37] text-white text-[0.6rem] sm:text-[0.62rem] font-semibold tracking-[0.16em] uppercase px-3 sm:px-4 py-[0.38rem] rounded-full"
                >
                  Private Farm Estate
                </span>
              </div>
              {/* peek circle */}
              <div className="absolute -bottom-5 sm:-bottom-6 -right-4 sm:-right-6 w-[100px] sm:w-[130px] h-[100px] sm:h-[130px] rounded-full overflow-hidden border-4 border-[#f7fafc] shadow-[0_8px_28px_rgba(45,55,72,0.18),0_0_0_1.5px_rgba(212,175,55,0.25)] z-20">
                <img
                  src="https://images.unsplash.com/photo-1761453607032-c0cadcbe7757?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGZhcm0lMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D"
                  alt="Mango orchard"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* float card */}
            <motion.div
              className="absolute top-5 sm:top-7 -right-2 sm:-right-5 bg-white border border-[rgba(212,175,55,0.16)] rounded-[18px] p-3 sm:p-4 flex items-center gap-2 sm:gap-3 z-30"
              style={{ boxShadow: "0 8px 36px rgba(212,175,55,0.18)" }}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              <Home size={14} color="#D4AF37" strokeWidth={1.5} />
              <div>
                <p
                  style={{
                    ...FF_HEAD,
                    fontSize: "clamp(1.2rem,3vw,1.55rem)",
                    color: "#d4af37",
                    lineHeight: 1,
                  }}
                >
                  1000+
                </p>
                <p
                  style={FF_BODY}
                  className="text-[0.55rem] sm:text-[0.58rem] font-semibold tracking-[0.12em] uppercase text-[#8899aa]"
                >
                  Sq. Yards Min. Plot
                </p>
              </div>
            </motion.div>
          </FadeUp>

          {/* Text col */}
          <FadeUp delay={0.2} className="flex flex-col items-start">
            <Eyebrow>Our Philosophy</Eyebrow>
            <Divider />
            <h2
              style={{
                ...FF_HEAD,
                fontSize: "clamp(1.8rem,4vw,3.4rem)",
                textTransform: "uppercase",
                letterSpacing: ".05em",
                lineHeight: 1.05,
              }}
              className="text-[#2d3748] mb-1"
            >
              BOLLYWOOD <br /> AEROCITY FARMS
            </h2>
            <p
              style={FF_BODY}
              className="text-[0.86rem] sm:text-[0.88rem] leading-[1.84] text-[#8899aa] mt-4 max-w-[440px]"
            >
              Walora Group is built on the belief that true luxury needs space.
              Each estate begins at 1000 Sq. Yards — offering the scale,
              privacy, and freedom to create a signature farmhouse, villa, or
              wellness retreat that remains yours for generations.
            </p>
            {/* stats row */}
            <div className="flex items-center gap-3 sm:gap-5 mt-7 p-4 sm:p-5 bg-white border border-[rgba(212,175,55,0.16)] rounded-[14px] w-full overflow-x-auto">
              {[
                { num: "20+", lbl: "Years" },
                null,
                { num: "4", lbl: "Plot Sizes" },
                null,
                { num: "100%", lbl: "Legal" },
              ].map((s, i) =>
                s === null ? (
                  <div
                    key={i}
                    className="w-px h-8 bg-[rgba(212,175,55,0.16)] flex-shrink-0"
                  />
                ) : (
                  <div
                    key={i}
                    className="flex flex-col gap-1 flex-1 min-w-[50px]"
                  >
                    <span
                      style={{
                        ...FF_HEAD,
                        fontSize: "clamp(1.1rem,3vw,1.45rem)",
                        color: "#d4af37",
                        lineHeight: 1,
                      }}
                    >
                      {s.num}
                    </span>
                    <span
                      style={FF_BODY}
                      className="text-[0.55rem] sm:text-[0.58rem] font-semibold tracking-[0.1em] uppercase text-[#8899aa]"
                    >
                      {s.lbl}
                    </span>
                  </div>
                ),
              )}
            </div>
            {/* pillars */}
            <div className="flex flex-col gap-3 mt-5 w-full">
              {[
                { Icon: Leaf, text: "Nature — Rooted Living" },
                {
                  Icon: Sparkles,
                  text: "Strong construction — freedom to build",
                },
                { Icon: Shield, text: "Government approved & fully secure" },
              ].map(({ Icon, text }, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-[8px] bg-[rgba(212,175,55,0.1)] border border-[rgba(212,175,55,0.16)] flex items-center justify-center flex-shrink-0">
                    <Icon size={14} color="#D4AF37" strokeWidth={1.5} />
                  </div>
                  <span
                    style={FF_BODY}
                    className="text-[0.83rem] sm:text-[0.85rem] font-medium text-[#4a5568]"
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ════ OUR PROMISE — DARK ════ */}
      <section className="bg-[#12161f] py-16 sm:py-20 lg:py-28">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-10 text-center">
          <FadeUp>
            <Eyebrow light>Our Promise</Eyebrow>
            <Divider center />
            <h2
              style={{
                ...FF_HEAD,
                fontSize: "clamp(1.6rem,4vw,3.2rem)",
                textTransform: "uppercase",
                letterSpacing: ".06em",
                lineHeight: 1.05,
              }}
              className="text-white"
            >
              FREEDOM TO BUILD.
            </h2>
            <p
              style={FF_BODY}
              className="text-[0.86rem] sm:text-[0.88rem] leading-[1.78] text-[rgba(255,255,255,0.6)] mt-3 max-w-[500px] mx-auto"
            >
              Bollywood AeroCity Resorts is among the rare approved farmhouse
              developments designed for secure, long-term luxury estate
              ownership. Build your vision — poolside villa, multi-generational
              retreat, or organic farm estate.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-10 sm:mt-12">
            {[
              {
                Icon: Leaf,
                title: "Nature-Rooted Living",
                desc: "Every estate is wrapped in mango and guava orchards with wide RCC roads, fancy street lights, and boundary walls defining your private sanctuary.",
                iconColor: "#2D7A4F",
                iconBg: "rgba(45,122,79,0.1)",
              },
              {
                Icon: Zap,
                title: "Prime Growth Location",
                desc: "Positioned 15 mins from Noida International Airport and YEIDA Film City — at the heart of Delhi NCR's next biggest growth corridor.",
                iconColor: "#D4AF37",
                iconBg: "rgba(212,175,55,0.1)",
              },
              {
                Icon: HeadphonesIcon,
                title: "Confidence to Invest",
                desc: "Fully government-approved, with planned gated development, organized estate planning, and a dedicated facility & maintenance office on-site.",
                iconColor: "#fff",
                iconBg: "rgba(255,255,255,0.06)",
              },
            ].map((c, i) => (
              <FadeUp key={i} delay={i * 0.15}>
                <motion.div
                  className="bg-[#1a2030] border border-[rgba(212,175,55,0.12)] rounded-[4px_64px_4px_64px] p-6 sm:p-9 text-left flex flex-col h-full cursor-default"
                  whileHover={{ y: -7, borderColor: "rgba(212,175,55,0.35)" }}
                  transition={{ type: "spring", stiffness: 280 }}
                >
                  <div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] flex items-center justify-center mb-4 sm:mb-5 flex-shrink-0"
                    style={{ background: c.iconBg }}
                  >
                    <c.Icon size={20} color={c.iconColor} strokeWidth={1.5} />
                  </div>
                  <h3
                    style={{
                      ...FF_HEAD,
                      fontSize: "clamp(1rem,2.5vw,1.15rem)",
                      textTransform: "uppercase",
                      letterSpacing: ".08em",
                    }}
                    className="text-white mb-3"
                  >
                    {c.title}
                  </h3>
                  <p
                    style={FF_BODY}
                    className="text-[0.82rem] sm:text-[0.84rem] leading-[1.75] text-[rgba(255,255,255,0.58)] flex-1"
                  >
                    {c.desc}
                  </p>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ════ OUR STORY ════ */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-28">
        <FadeUp className="mb-8 sm:mb-10">
          <Eyebrow> Accommodation</Eyebrow>
          <Divider />
          <h2
            style={{
              ...FF_HEAD,
              fontSize: "clamp(2rem,5vw,4.5rem)",
              textTransform: "uppercase",
              letterSpacing: ".04em",
              lineHeight: 1,
            }}
            className="text-[#2d3748]"
          >
            SAFE SECURE
            <br />
            <span className="text-[#D4AF37]"> LIVING.</span>
          </h2>
        </FadeUp>

        {/* image strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {storyCards.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-[4px_40px_4px_40px] overflow-hidden border border-[rgba(212,175,55,0.18)] shadow-lg"
            >
              <div className="overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div
                className="w-full h-[4px]"
                style={{ backgroundColor: item.dividerColor }}
              />

              <div className="p-6">
                {/* <h3
                  style={FF_HEAD}
                  className="text-[#2d3748] text-2xl mt-2 mb-3 uppercase"
                >
                  {item.title}
                </h3> */}

                <p style={FF_BODY} className="text-[#8899aa] text-sm leading-7">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ════ CTA — DARK ════ */}
      <section className="bg-[#12161f] relative overflow-hidden py-16 sm:py-20 lg:py-28 px-4 sm:px-8 lg:px-10">
        <div
          className="absolute pointer-events-none z-0"
          style={{
            background:
              "radial-gradient(circle,rgba(212,175,55,0.07) 0%,transparent 70%)",
            width: "560px",
            height: "560px",
            bottom: "-200px",
            right: "-200px",
            borderRadius: "50%",
          }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg,transparent,rgba(212,175,55,0.4),transparent)",
          }}
        />

        <div className="relative z-10 max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-24 items-center">
          <FadeUp className="flex flex-col items-start" delay={0.05}>
            <Eyebrow light>Begin Your Journey</Eyebrow>
            <Divider />
            <h2
              style={{
                ...FF_HEAD,
                fontSize: "clamp(1.8rem,4vw,3.2rem)",
                textTransform: "uppercase",
                letterSpacing: ".05em",
                lineHeight: 1.05,
              }}
              className="text-white"
            >
              YOUR DREAM ESTATE
              <br />
              IS CLOSER THAN
              <br />
              YOU THINK.
            </h2>
            <p
              style={FF_BODY}
              className="text-[0.86rem] sm:text-[0.88rem] leading-[1.82] text-[rgba(255,255,255,0.6)] mt-4 max-w-[400px]"
            >
              Schedule a site visit with one of our estate advisors —
              complimentary, no obligations, completely transparent.
            </p>

            {/* Social Media Links with SVG icons */}
            <div className="flex items-center gap-4 mt-5">
              <a
                href="https://waloragroup.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[rgba(255,255,255,0.55)] hover:text-[#D4AF37] transition-colors text-[0.72rem]"
                style={FF_BODY}
              >
                <GlobeSVG />
                <span>waloragroup.com</span>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61590551948081"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[rgba(255,255,255,0.55)] hover:text-[#D4AF37] transition-colors text-[0.72rem]"
                style={FF_BODY}
              >
                <FacebookSVG />
                <span>waloragroup</span>
              </a>
              <a
                href="https://www.instagram.com/waloragroup/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[rgba(255,255,255,0.55)] hover:text-[#D4AF37] transition-colors text-[0.72rem]"
                style={FF_BODY}
              >
                <InstagramSVG />
                <span>waloragroup</span>
              </a>
            </div>

            <div className="flex flex-col gap-3 mt-6 sm:mt-7 w-full max-w-[440px]">
              <Link to="/contact">
                <motion.button
                  style={FF_BODY}
                  className="flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-4 rounded-[14px] cursor-pointer text-left bg-[#d4af37] text-white border-none shadow-[0_8px_28px_rgba(212,175,55,0.28)] w-full"
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0 12px 40px rgba(212,175,55,0.4)",
                    backgroundColor: "#e9d06e",
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  <CalendarDays size={17} className="flex-shrink-0" />
                  <div className="flex-1 flex flex-col">
                    <span className="text-[0.82rem] sm:text-[0.85rem] font-semibold tracking-[0.02em]">
                      Book a Site Visit
                    </span>
                    <span className="text-[0.68rem] sm:text-[0.7rem] opacity-70 tracking-[0.02em]">
                      Available Mon–Sat, 9am–7pm
                    </span>
                  </div>
                  <ArrowRight size={15} className="flex-shrink-0" />
                </motion.button>
              </Link>

              <motion.button
                style={{ ...FF_BODY, background: "#1a2030" }}
                className="flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-4 rounded-[14px] cursor-pointer text-left border-[1.5px] border-[rgba(212,175,55,0.14)] text-white shadow-[0_4px_20px_rgba(0,0,0,0.25)] w-full"
                whileHover={{ scale: 1.03, borderColor: "#d4af37" }}
                whileTap={{ scale: 0.97 }}
              >
                <PhoneCall
                  size={17}
                  color="#D4AF37"
                  className="flex-shrink-0"
                />
                <div className="flex-1 flex flex-col">
                  <span className="text-[0.82rem] sm:text-[0.85rem] font-semibold tracking-[0.02em]">
                    Call Us Directly
                  </span>
                  <span className="text-[0.68rem] sm:text-[0.7rem] text-[rgba(255,255,255,0.45)] tracking-[0.02em]">
                    Village Sarakpur, G.B. Nagar, Near Dankaur
                  </span>
                </div>
              </motion.button>
            </div>

            <div
              style={FF_BODY}
              className="flex items-center gap-2 mt-4 text-[0.65rem] sm:text-[0.68rem] text-[rgba(255,255,255,0.4)]"
            >
              <Shield size={12} color="#D4AF37" className="flex-shrink-0" />
              <span>
                100% legal · YEIDA approved · Yamuna Expressway Region
              </span>
            </div>
          </FadeUp>

          <FadeUp
            className="relative rounded-[28px_6px_28px_6px] sm:rounded-[40px_6px_40px_6px] overflow-hidden shadow-[0_24px_72px_rgba(45,55,72,0.15)]"
            delay={0.22}
          >
            <img
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=85"
              alt="Luxury farm estate at dusk"
              className="block w-full object-cover transition-transform duration-[600ms] hover:scale-[1.04]"
              style={{
                height: "clamp(240px,45vw,480px)",
                borderRadius: "inherit",
              }}
            />
            <div
              style={{ ...FF_BODY, backdropFilter: "blur(8px)" }}
              className="absolute top-4 sm:top-5 right-4 sm:right-5 bg-[rgba(18,22,31,0.88)] border border-[rgba(212,175,55,0.2)] rounded-full px-3 sm:px-4 py-[0.3rem] sm:py-[0.38rem] text-[0.58rem] sm:text-[0.62rem] font-semibold tracking-[0.12em] uppercase text-white"
            >
              Not Plots. Private Estates.
            </div>
            <motion.div
              className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 border border-[rgba(212,175,55,0.18)] rounded-[18px] p-3 sm:p-4 max-w-[200px] sm:max-w-[240px]"
              style={{
                background: "rgba(18,22,31,0.92)",
                backdropFilter: "blur(12px)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} fill="#D4AF37" color="#D4AF37" />
                ))}
              </div>
              <p
                style={{
                  ...FF_HEAD,
                  fontStyle: "italic",
                  fontSize: "clamp(0.75rem,2vw,.82rem)",
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.55,
                  marginBottom: ".5rem",
                }}
              >
                "Walora found us the perfect farm estate near the airport. A
                truly extraordinary investment."
              </p>
              <p
                style={FF_BODY}
                className="text-[0.62rem] sm:text-[0.65rem] font-semibold text-[#d4af37] tracking-[0.06em]"
              >
                — Rajiv S., Greater Noida
              </p>
            </motion.div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
