import { useState } from "react";
import {
  MapPin,
  Bed,
  Bath,
  Car,
  Maximize2,
  TreePine,
  Calendar,
  Phone,
  Mail,
  MessageSquare,
  Star,
  ChevronRight,
  ArrowLeft,
  Shield,
  Zap,
  Wifi,
  Wind,
  Dumbbell,
  Waves,
  Sun,
  Leaf,
  TrendingUp,
  Home,
  Search,
  SlidersHorizontal,
  MoveRight,
  CheckCircle2,
  User,
  Clock,
  Award,
  Eye,
  Heart,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Jost:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }
    body { background: #F7F3EC; font-family: 'DM Sans', sans-serif; color: #1C1C1E; }
    ::selection { background: rgba(212,175,55,0.25); color: #1C1C1E; }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #C9A227; border-radius: 99px; }

    .btn-gold { transition: all 0.3s cubic-bezier(0.16,1,0.3,1); }
    .btn-gold:hover { background: #C9A227 !important; transform: translateY(-2px); box-shadow: 0 12px 32px rgba(212,175,55,0.35) !important; }
    .btn-outline { transition: all 0.3s cubic-bezier(0.16,1,0.3,1); }
    .btn-outline:hover { background: #D4AF37 !important; color: #fff !important; transform: translateY(-2px); }

    .nav-item { transition: color 0.2s; cursor: pointer; }
    .nav-item:hover { color: #D4AF37 !important; }

    .thumb-item { transition: all 0.2s; cursor: pointer; }
    .thumb-item:hover { opacity: 1 !important; }

    .amenity-chip { transition: all 0.25s; }
    .amenity-chip:hover { border-color: #D4AF37 !important; background: rgba(212,175,55,0.06) !important; }

    .spec-row { transition: background 0.15s; }
    .spec-row:hover { background: rgba(212,175,55,0.04) !important; }

    .input-field { transition: border-color 0.2s, box-shadow 0.2s; }
    .input-field:focus { outline: none; border-color: #D4AF37 !important; box-shadow: 0 0 0 3px rgba(212,175,55,0.12) !important; }

    @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .anim-1 { animation: fadeUp 0.6s ease both; }
    .anim-2 { animation: fadeUp 0.6s 0.1s ease both; }
    .anim-3 { animation: fadeUp 0.6s 0.2s ease both; }

    .serif { font-family: 'Cormorant Garamond', serif; }
    .eyebrow { font-size: 10px; font-weight: 500; letter-spacing: 3.5px; text-transform: uppercase; color: #D4AF37; }

    .divider-gold { display: block; width: 40px; height: 1.5px; background: #D4AF37; margin-top: 16px; margin-bottom: 24px; }
    .divider-gold-center { display: block; width: 40px; height: 1.5px; background: #D4AF37; margin: 16px auto 24px; }

    .filter-select { appearance: none; cursor: pointer; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23718096' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; }

    .gallery-main { position: relative; overflow: hidden; border-radius: 20px; }

    .tag-pill { display: inline-flex; align-items: center; gap: 5px; padding: 5px 12px; border-radius: 99px; font-size: 11px; font-weight: 500; letter-spacing: 0.5px; }

    .invest-card { transition: all 0.3s; }
    .invest-card:hover { transform: translateY(-4px); }

    .pc-card {
      position: relative; height: 460px; border-radius: 0px 60px 0px 60px;
      overflow: hidden; cursor: pointer; background: #0d0d0d;
      transition: transform 0.5s cubic-bezier(0.16,1,0.3,1);
    }
    .pc-card:hover { transform: translateY(-6px); }
    .pc-img {
      width: 100%; height: 100%; object-fit: cover;
      filter: brightness(0.88) saturate(1.05);
      transition: transform 0.9s cubic-bezier(0.16,1,0.3,1);
    }
    .pc-card:hover .pc-img { transform: scale(1.06); }

    .pc-default {
      position: absolute; inset: 0; z-index: 2;
      display: flex; flex-direction: column; justify-content: flex-end;
      padding: 24px;
      background: linear-gradient(to top, rgba(5,5,5,0.78) 0%, rgba(5,5,5,0.18) 40%, transparent 70%);
      transition: opacity 0.38s ease;
    }
    .pc-card:hover .pc-default { opacity: 0; pointer-events: none; }

    .pc-hover {
      position: absolute; inset: 0; z-index: 3;
      display: flex; flex-direction: column; justify-content: flex-end;
      padding: 24px 26px;
      background: linear-gradient(to top, rgba(4,4,4,0.97) 0%, rgba(4,4,4,0.70) 38%, rgba(4,4,4,0.06) 72%, transparent 100%);
      opacity: 0;
      transition: opacity 0.42s cubic-bezier(0.16,1,0.3,1);
    }
    .pc-card:hover .pc-hover { opacity: 1; }

    .pc-inner {
      transform: translateY(16px);
      transition: transform 0.48s cubic-bezier(0.16,1,0.3,1);
    }
    .pc-card:hover .pc-inner { transform: translateY(0); }

    .pc-save {
      position: absolute; top: 14px; right: 14px; z-index: 4;
      width: 36px; height: 36px; border-radius: 50%;
      background: rgba(255,255,255,0.10);
      border: 0.5px solid rgba(255,255,255,0.20);
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; color: rgba(255,255,255,0.7);
      backdrop-filter: blur(8px);
      transition: all 0.25s;
    }
    .pc-save:hover { background: rgba(201,168,76,0.25); border-color: rgba(201,168,76,0.5); color: #C9A84C; }
    .pc-save.saved { background: rgba(201,168,76,0.25); border-color: rgba(201,168,76,0.5); color: #C9A84C; }

    .pc-cta-arrow {
      width: 32px; height: 32px; border-radius: 50%;
      border: 0.5px solid rgba(201,168,76,0.4);
      display: flex; align-items: center; justify-content: center;
      color: #C9A84C; transition: all 0.3s;
    }
    .pc-card:hover .pc-cta-arrow { background: rgba(201,168,76,0.15); border-color: rgba(201,168,76,0.6); }

    .mobile-menu {
      position: fixed; inset: 0; z-index: 200;
      background: rgba(28,28,30,0.97);
      display: flex; flex-direction: column;
      padding: 24px 28px;
      animation: fadeUp 0.25s ease;
    }

    .map-iframe {
      width: 100%; height: 220px; border: none;
      border-radius: 14px; filter: saturate(0.85);
    }

    @media (min-width: 1200px) {
      .hero-inner { max-width: 720px; }
    }

    @media (max-width: 1023px) {
      .detail-hero-grid { grid-template-columns: 1fr !important; }
      .detail-sticky { position: static !important; top: auto !important; }
      .specs-form-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
      .advisor-form-grid { grid-template-columns: 1fr !important; }
      .footer-grid { grid-template-columns: 1fr 1fr !important; }
      .similar-grid { grid-template-columns: repeat(auto-fill, minmax(280px,1fr)) !important; }
    }

    @media (max-width: 767px) {
      .nav-links { display: none !important; }
      .nav-cta-desktop { display: none !important; }
      .nav-hamburger { display: flex !important; }

      .page-pad { padding-left: 20px !important; padding-right: 20px !important; }
      .hero-section { padding: 72px 20px 60px !important; }
      .hero-h1 { font-size: clamp(32px,8vw,52px) !important; }
      .hero-btns { flex-wrap: wrap !important; gap: 10px !important; }
      .hero-btns button { flex: 1 1 140px !important; }

      .filter-bar { padding: 16px 20px !important; gap: 10px !important; }
      .filter-bar > div { flex: 1 1 100% !important; }
      .filter-select-wrap { flex: 1 1 calc(50% - 5px) !important; }

      .results-pad { padding: 36px 20px 60px !important; }
      .card-grid { grid-template-columns: 1fr !important; }

      .pc-card { height: 400px; }

      .detail-back-bar { padding: 24px 20px 0 !important; }
      .detail-breadcrumb { display: none !important; }
      .gallery-main { border-radius: 14px !important; height: 280px !important; }
      .thumb-strip { grid-template-columns: repeat(4,1fr) !important; gap: 6px !important; margin-top: 8px !important; }
      .thumb-strip > div { height: 64px !important; }

      .price-box { padding: 18px 20px !important; }
      .price-box .serif { font-size: 32px !important; }
      .spec-mini-grid { grid-template-columns: repeat(3,1fr) !important; gap: 8px !important; }
      .spec-mini-card { padding: 10px 8px !important; }

      .section-title { font-size: 28px !important; }
      .amenities-grid { grid-template-columns: repeat(auto-fill, minmax(130px,1fr)) !important; gap: 10px !important; }

      .invest-grid { grid-template-columns: 1fr 1fr !important; gap: 10px !important; }
      .form-2col { grid-template-columns: 1fr !important; }

      .footer-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
      .footer-bottom { flex-direction: column !important; gap: 8px !important; text-align: center !important; }
      .footer-links-row { display: none !important; }

      .similar-grid { grid-template-columns: 1fr !important; }
      .location-invest-grid { grid-template-columns: 1fr !important; gap: 40px !important; }

      .advisor-form-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
      .advisor-card { order: 2; }
      .form-card { order: 1; }

      .trust-row { flex-wrap: wrap !important; gap: 8px !important; justify-content: flex-start !important; }

      .map-iframe { height: 180px; }
    }

    @media (max-width: 399px) {
      .spec-mini-grid { grid-template-columns: repeat(2,1fr) !important; }
      .invest-grid { grid-template-columns: 1fr !important; }
    }
  `}</style>
);

const properties = [
  {
    id: 1,
    name: "Bollywood AeroCity — Estate 1000",
    type: "Farm Estate",
    location: "Village Sarakpur, Near Dankaur, Yamuna Expressway",
    price: "On Request",
    priceNote: "1000 Sq. Yards · YEIDA Approved · Gated Community",
    bedrooms: 4,
    bathrooms: 4,
    land: "1000 Sq. Yds",
    built: "Build Your Own",
    parking: 4,
    status: "Ready to Move",
    furnishing: "Plot — Pakka Construction Allowed",
    yearBuilt: 2024,
    description:
      "Your entry into NCR's most exciting growth corridor. A 1000 Sq. Yard private estate plot inside a fully approved gated development, surrounded by mango and guava orchards — 15 mins from Noida International Airport.",
    longDesc:
      "Bollywood AeroCity Estate 1000 is the perfect starting point for those seeking a luxurious private farmhouse within NCR's most forward-looking investment zone. Set inside a planned gated community with wide RCC roads, government electricity provision, 24/7 CCTV surveillance, and a dedicated Facility & Maintenance Office, this 1000 Sq. Yard plot gives you the freedom to build exactly the farmhouse, villa, or wellness retreat you've always imagined. The estate is enveloped by lush mango and guava orchards, with immediate access to the Horse Riding Track, Clubhouse, Gym, Archery Range, Party Lawn, Café, Bonfire Area, Net Cricket, and Party Deck — a complete nature-rooted lifestyle community.",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=85",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=85",
    ],
    mapLat: 28.371,
    mapLng: 77.5533,
    mapQuery: "Dankaur,+Greater+Noida,+Uttar+Pradesh,+India",
    nearbyPlaces: [
      {
        Icon: Award,
        cat: "Airport",
        places: "Noida International Airport, Jewar (15 mins)",
      },
      {
        Icon: Shield,
        cat: "Film City",
        places: "YEIDA Film City — 1,000 Acres (15 mins)",
      },
      {
        Icon: MoveRight,
        cat: "Connectivity",
        places:
          "New Noida (5 mins) · GT Road (15 mins) · Yamuna Expressway (5 mins)",
      },
      {
        Icon: Home,
        cat: "Education",
        places: "Galgotias University, Pari Chowk (15 mins)",
      },
    ],
    investment: [
      { Icon: TrendingUp, val: "18–24%", label: "Annual Appreciation" },
      { Icon: Home, val: "NCR Belt", label: "Prime Location" },
      { Icon: MapPin, val: "5 Mins", label: "New Noida" },
      { Icon: Calendar, val: "2025", label: "Airport Opening" },
      { Icon: Award, val: "YEIDA", label: "Govt. Approved" },
      { Icon: Zap, val: "1000 Ac", label: "Film City Nearby" },
    ],
  },
  {
    id: 2,
    name: "Bollywood AeroCity — Estate 1500",
    type: "Farm Estate",
    location: "Village Sarakpur, Near Dankaur, Yamuna Expressway",
    price: "On Request",
    priceNote: "1500 Sq. Yards · Government Electricity · Wide Roads",
    bedrooms: 5,
    bathrooms: 5,
    land: "1500 Sq. Yds",
    built: "Build Your Own",
    parking: 6,
    status: "Ready to Move",
    furnishing: "Plot — Pakka Construction Allowed",
    yearBuilt: 2024,
    description:
      "A 1500 Sq. Yard private green estate in the heart of Yamuna Expressway's next big growth nucleus — ideal for a signature luxury farm villa with private pool, landscaped gardens, and organic farming spaces.",
    longDesc:
      "Bollywood AeroCity Estate 1500 offers the perfect canvas for a multi-generational luxury farmhouse. With 1500 Sq. Yards of land at your disposal, you have the space for a signature villa, private pool, sun deck, and a lush organic kitchen garden — all within a fully approved, planned gated development. The community's wide internal RCC roads, fancy street lighting, boundary walls, government electricity, and 24/7 security make this a completely worry-free investment. Located just 15 mins from the upcoming Noida International Airport and steps from the YEIDA Film City zone, property values here are positioned for significant long-term appreciation in one of Delhi NCR's fastest-growing corridors.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=85",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=85",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900&q=85",
    ],
    mapLat: 28.371,
    mapLng: 77.5533,
    mapQuery: "Dankaur,+Greater+Noida,+Uttar+Pradesh,+India",
    nearbyPlaces: [
      {
        Icon: Award,
        cat: "Airport",
        places: "Noida International Airport, Jewar (15 mins)",
      },
      {
        Icon: Shield,
        cat: "Film City",
        places: "YEIDA Film City — 1,000 Acres (15 mins)",
      },
      {
        Icon: MoveRight,
        cat: "Connectivity",
        places: "Dankaur Railway Station (8 mins) · Yamuna Expressway (5 mins)",
      },
      {
        Icon: Home,
        cat: "Education",
        places: "Galgotias University, Pari Chowk (15 mins)",
      },
    ],
    investment: [
      { Icon: TrendingUp, val: "20–26%", label: "Annual Appreciation" },
      { Icon: Home, val: "1500 Sq.Yds", label: "Plot Size" },
      { Icon: MapPin, val: "8 Mins", label: "Railway Station" },
      { Icon: Calendar, val: "2025", label: "Airport Opening" },
      { Icon: Award, val: "YEIDA", label: "Govt. Approved" },
      { Icon: Zap, val: "F1 Track", label: "Buddh Circuit" },
    ],
  },
  {
    id: 3,
    name: "Bollywood AeroCity — Estate 2000",
    type: "Farm Estate",
    location: "Village Sarakpur, Near Dankaur, Yamuna Expressway",
    price: "On Request",
    priceNote: "2000 Sq. Yards · Premium Corner Plot · Gated Estate",
    bedrooms: 6,
    bathrooms: 6,
    land: "2000 Sq. Yds",
    built: "Build Your Own",
    parking: 8,
    status: "Ready to Move",
    furnishing: "Plot — Pakka Construction Allowed",
    yearBuilt: 2024,
    description:
      "For those who demand true scale and privacy — a 2000 Sq. Yard estate plot offering space for a resort-style farmhouse with multi-car garaging, private orchard, infinity pool, and dedicated guest quarters.",
    longDesc:
      "Bollywood AeroCity Estate 2000 is designed for the discerning investor who understands that true luxury needs space. At 2000 Sq. Yards, this plot comfortably accommodates a resort-style farmhouse with a private pool, landscaped gardens, organic farming spaces, a dedicated guest cottage, and multi-car garaging — everything that defines premium farm estate living. The gated community's comprehensive infrastructure — RCC roads, street lighting, boundary walls, CCTV, security guards, government electricity, and an on-site Facility & Maintenance Office — means your estate is fully supported from day one. Positioned at the heart of NCR's next mega growth nucleus, this is as much a lifestyle statement as it is a sound financial decision.",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900&q=85",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=85",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=85",
    ],
    mapLat: 28.371,
    mapLng: 77.5533,
    mapQuery: "Dankaur,+Greater+Noida,+Uttar+Pradesh,+India",
    nearbyPlaces: [
      {
        Icon: Award,
        cat: "Airport",
        places: "Noida International Airport, Jewar (15 mins)",
      },
      {
        Icon: Shield,
        cat: "Film City",
        places: "YEIDA Film City — North India's Largest (15 mins)",
      },
      {
        Icon: MoveRight,
        cat: "Connectivity",
        places: "New Noida (5 mins) · Bilaspur (10 mins) · GT Road (15 mins)",
      },
      {
        Icon: Home,
        cat: "Recreation",
        places: "Buddh International Circuit, F1 Track (Nearby)",
      },
    ],
    investment: [
      { Icon: TrendingUp, val: "22–28%", label: "Annual Appreciation" },
      { Icon: Home, val: "2000 Sq.Yds", label: "Plot Size" },
      { Icon: MapPin, val: "15 Mins", label: "Film City" },
      { Icon: Calendar, val: "2025", label: "Airport Opening" },
      { Icon: Award, val: "YEIDA", label: "Govt. Approved" },
      { Icon: Zap, val: "Top 3%", label: "NCR Growth Zone" },
    ],
  },
  {
    id: 4,
    name: "Bollywood AeroCity — Grand Estate 2500",
    type: "Farm Estate",
    location: "Village Sarakpur, Near Dankaur, Yamuna Expressway",
    price: "On Request",
    priceNote: "2500 Sq. Yards · Flagship Plot · Maximum Privacy",
    bedrooms: 7,
    bathrooms: 8,
    land: "2500 Sq. Yds",
    built: "Build Your Own",
    parking: 10,
    status: "Ready to Move",
    furnishing: "Plot — Pakka Construction Allowed",
    yearBuilt: 2024,
    description:
      "The crown jewel of Bollywood AeroCity Resorts — a 2500 Sq. Yard flagship estate offering unmatched scale, privacy, and investment potential in NCR's most future-ready corridor near Noida International Airport.",
    longDesc:
      "Bollywood AeroCity Grand Estate 2500 is the definitive statement of luxury farm living in the Delhi NCR region. With 2500 Sq. Yards of land, this is one of the largest private estate plots available in the Yamuna Expressway growth corridor. The scale here is extraordinary — enough for a multi-wing farmhouse, twin pools, a private orchard, organic kitchen garden, stables, guest quarters, and a dedicated entertainment wing. The surrounding gated community provides comprehensive infrastructure: government electricity, wide internal RCC roads, fancy street lighting, complete boundary wall coverage, 24/7 CCTV surveillance, trained security guards, and an on-site Facility & Maintenance Office. Located at the intersection of the Noida International Airport, YEIDA Film City, and New Noida's mega expansion, this estate represents the pinnacle of both lifestyle and investment opportunity in the NCR.",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=85",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=85",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=85",
    ],
    mapLat: 28.371,
    mapLng: 77.5533,
    mapQuery: "Dankaur,+Greater+Noida,+Uttar+Pradesh,+India",
    nearbyPlaces: [
      {
        Icon: Award,
        cat: "Airport",
        places: "Noida International Airport, Jewar (15 mins)",
      },
      {
        Icon: Shield,
        cat: "Film City",
        places: "YEIDA Film City — 1,000 Acres (15 mins)",
      },
      {
        Icon: MoveRight,
        cat: "Connectivity",
        places: "Yamuna Expressway (5 mins) · New Noida (5 mins)",
      },
      {
        Icon: Home,
        cat: "Recreation",
        places: "Buddh International Circuit (F1) · Bilaspur (10 mins)",
      },
    ],
    investment: [
      { Icon: TrendingUp, val: "24–30%", label: "Annual Appreciation" },
      { Icon: Home, val: "2500 Sq.Yds", label: "Flagship Plot" },
      { Icon: MapPin, val: "Top 1%", label: "NCR Growth Index" },
      { Icon: Calendar, val: "2025", label: "Airport Opening" },
      { Icon: Award, val: "YEIDA", label: "Govt. Approved" },
      { Icon: Zap, val: "80 Villages", label: "New Noida Zone" },
    ],
  },
  {
    id: 5,
    name: "Bollywood AeroCity — Nature Villa 1000",
    type: "Villa",
    location: "Village Sarakpur, Near Dankaur, Yamuna Expressway",
    price: "On Request",
    priceNote: "1000 Sq. Yards · Pre-designed Villa Option · Gated",
    bedrooms: 4,
    bathrooms: 4,
    land: "1000 Sq. Yds",
    built: "3,500 sq.ft",
    parking: 4,
    status: "Under Construction",
    furnishing: "Semi-Furnished",
    yearBuilt: 2025,
    description:
      "A pre-designed signature villa within Bollywood AeroCity Resorts — nature-integrated architecture with private pool, landscaped garden, and Mango orchard frontage. Possession 2025.",
    longDesc:
      "Bollywood AeroCity Nature Villa 1000 is a pre-designed luxury farmhouse built for those who want to move in without the wait of custom construction. Spanning 3,500 sq.ft on a 1000 Sq. Yard plot, this villa features nature-integrated architecture with stone masonry, wide wooden decks, and floor-to-ceiling glazing that frames the surrounding mango orchard. The private pool and sun deck overlook the orchard on three sides, creating an immersive green experience unlike anything else in the NCR. Four bedroom suites, each with private balconies and ensuite bathrooms, ensure complete comfort and privacy. The villa sits inside Bollywood AeroCity's fully approved gated community with all infrastructure in place — allowing immediate, worry-free occupation.",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=85",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=85",
    ],
    mapLat: 28.371,
    mapLng: 77.5533,
    mapQuery: "Dankaur,+Greater+Noida,+Uttar+Pradesh,+India",
    nearbyPlaces: [
      {
        Icon: Award,
        cat: "Airport",
        places: "Noida International Airport, Jewar (15 mins)",
      },
      { Icon: Shield, cat: "Film City", places: "YEIDA Film City (15 mins)" },
      {
        Icon: MoveRight,
        cat: "Connectivity",
        places: "New Noida (5 mins) · Yamuna Expressway (5 mins)",
      },
      {
        Icon: Home,
        cat: "Education",
        places: "Galgotias University (15 mins) · Dankaur Railway (8 mins)",
      },
    ],
    investment: [
      { Icon: TrendingUp, val: "20–25%", label: "Annual Appreciation" },
      { Icon: Home, val: "₹2.5 L/mo", label: "Rental Potential" },
      { Icon: MapPin, val: "5 Mins", label: "Yamuna Expwy" },
      { Icon: Calendar, val: "2025", label: "Possession" },
      { Icon: Award, val: "YEIDA", label: "Govt. Approved" },
      { Icon: Zap, val: "F1 Track", label: "Buddh Circuit" },
    ],
  },
  {
    id: 6,
    name: "Bollywood AeroCity — Premium Villa 1500",
    type: "Villa",
    location: "Village Sarakpur, Near Dankaur, Yamuna Expressway",
    price: "On Request",
    priceNote: "1500 Sq. Yards · Premium Corner Villa · Ready Soon",
    bedrooms: 5,
    bathrooms: 6,
    land: "1500 Sq. Yds",
    built: "5,200 sq.ft",
    parking: 6,
    status: "Under Construction",
    furnishing: "Fully Furnished",
    yearBuilt: 2025,
    description:
      "A premium fully-furnished corner villa on 1500 Sq. Yards — featuring a private infinity pool, rooftop entertainment deck, organic kitchen garden, and direct orchard views in Bollywood AeroCity's most coveted location.",
    longDesc:
      "Bollywood AeroCity Premium Villa 1500 occupies the most sought-after corner plot in the development — benefiting from natural light and orchard views on two sides. The 5,200 sq.ft villa is fully furnished and designed for resort-style living: a private infinity pool oriented towards the sunrise, a rooftop entertainment deck with outdoor kitchen and bar, five bedroom suites with individual balconies, and a dedicated 800 sq.ft organic kitchen garden. The interior design blends warm stone masonry with contemporary finishes — wide-plank teak floors, Calacatta marble bathrooms, and custom joinery throughout. With full infrastructure in place including government electricity, RCC roads, 24/7 security, and an on-site maintenance team, this villa is completely move-in ready and requires zero additional investment.",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=85",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=85",
    ],
    mapLat: 28.371,
    mapLng: 77.5533,
    mapQuery: "Dankaur,+Greater+Noida,+Uttar+Pradesh,+India",
    nearbyPlaces: [
      {
        Icon: Award,
        cat: "Airport",
        places: "Noida International Airport, Jewar (15 mins)",
      },
      {
        Icon: Shield,
        cat: "Film City",
        places: "YEIDA Film City — 1,000 Acres (15 mins)",
      },
      {
        Icon: MoveRight,
        cat: "Connectivity",
        places: "New Noida (5 mins) · GT Road (15 mins)",
      },
      {
        Icon: Home,
        cat: "Recreation",
        places: "Buddh International Circuit (F1) · Bilaspur (10 mins)",
      },
    ],
    investment: [
      { Icon: TrendingUp, val: "22–28%", label: "Annual Appreciation" },
      { Icon: Home, val: "₹3.5 L/mo", label: "Rental Potential" },
      { Icon: MapPin, val: "Corner Plot", label: "Premium Location" },
      { Icon: Calendar, val: "2025", label: "Possession" },
      { Icon: Award, val: "YEIDA", label: "Govt. Approved" },
      { Icon: Zap, val: "Top 2%", label: "NCR Growth Zone" },
    ],
  },
];

const amenities = [
  { icon: Home, label: "Clubhouse & Gym" },
  { icon: Leaf, label: "Mango Orchard" },
  { icon: Shield, label: "24×7 Security" },
  { icon: Eye, label: "CCTV Surveillance" },
  { icon: TreePine, label: "Guava Orchard" },
  { icon: Waves, label: "Horse Riding Track" },
  { icon: Car, label: "Wide RCC Roads" },
  { icon: Sun, label: "Party Lawn" },
  { icon: Zap, label: "Govt. Electricity" },
  { icon: Dumbbell, label: "Archery Range" },
  { icon: Wind, label: "Fancy Street Lights" },
  { icon: MapPin, label: "Boundary Walls" },
  { icon: Star, label: "Bonfire Area" },
  { icon: Award, label: "Net Cricket" },
  { icon: Mail, label: "Party Deck" },
  { icon: MoveRight, label: "Maintenance Office" },
];

// ─── SHARED UI ─────────────────────────────────────────────────────────────
const Eyebrow = ({ children, center }) => (
  <p className="eyebrow" style={{ textAlign: center ? "center" : "left" }}>
    {children}
  </p>
);
const GoldDivider = ({ center }) =>
  center ? (
    <span className="divider-gold-center" />
  ) : (
    <span className="divider-gold" />
  );

const TypeBadge = ({ type }) => (
  <span
    className="tag-pill"
    style={{
      background: "rgba(212,175,55,0.10)",
      border: "1px solid rgba(212,175,55,0.35)",
      color: "#C9A227",
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      fontSize: 10,
    }}
  >
    {type}
  </span>
);

const StatusBadge = ({ status }) => {
  const ready = status === "Ready to Move";
  return (
    <span
      className="tag-pill"
      style={{
        background: ready ? "rgba(52,168,83,0.08)" : "rgba(251,146,60,0.08)",
        border: `1px solid ${ready ? "rgba(52,168,83,0.3)" : "rgba(251,146,60,0.3)"}`,
        color: ready ? "#1E8449" : "#C05621",
        fontSize: 10,
        textTransform: "uppercase",
        letterSpacing: "1.5px",
      }}
    >
      {status}
    </span>
  );
};

const BtnGold = ({ children, onClick, full, sm, icon: Icon }) => (
  <button
    className="btn-gold"
    onClick={onClick}
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      cursor: "pointer",
      border: "none",
      background: "#D4AF37",
      color: "#fff",
      borderRadius: 10,
      fontFamily: "'DM Sans', sans-serif",
      padding: sm ? "10px 18px" : "14px 24px",
      fontSize: sm ? 11 : 13,
      fontWeight: 500,
      letterSpacing: "1px",
      textTransform: "uppercase",
      width: full ? "100%" : "auto",
      whiteSpace: "nowrap",
    }}
  >
    {Icon && <Icon size={15} />}
    {children}
  </button>
);

const BtnOutline = ({ children, onClick, full, icon: Icon }) => (
  <button
    className="btn-outline"
    onClick={onClick}
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      cursor: "pointer",
      background: "transparent",
      color: "#D4AF37",
      border: "1.5px solid #D4AF37",
      borderRadius: 10,
      fontFamily: "'DM Sans', sans-serif",
      padding: "13px 24px",
      fontSize: 13,
      fontWeight: 500,
      letterSpacing: "1px",
      textTransform: "uppercase",
      width: full ? "100%" : "auto",
      whiteSpace: "nowrap",
    }}
  >
    {Icon && <Icon size={15} />}
    {children}
  </button>
);

// ─── NAVBAR ────────────────────────────────────────────────────────────────
const Navbar = ({ onBack, onFilterType }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(247,243,236,0.92)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(212,175,55,0.15)",
        }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "0 24px",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            onClick={onBack}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                background: "#1C1C1E",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "#D4AF37", fontSize: 14, lineHeight: 1 }}>
                ◆
              </span>
            </div>
            <div>
              <div
                className="serif"
                style={{
                  fontSize: 18,
                  fontWeight: 500,
                  color: "#1C1C1E",
                  lineHeight: 1,
                }}
              >
                Walora Group
              </div>
              <div
                style={{
                  fontSize: 8,
                  letterSpacing: "2.5px",
                  color: "#D4AF37",
                  textTransform: "uppercase",
                  marginTop: 2,
                }}
              >
                Bollywood AeroCity Resorts
              </div>
            </div>
          </div>

          <div className="nav-links" style={{ display: "flex", gap: 28 }}>
            {[
              { label: "Farm Estates", type: "Farm Estate" },
              { label: "Villas", type: "Villa" },
              { label: "All Properties", type: "All" },
            ].map(({ label, type }) => (
              <span
                key={label}
                className="nav-item"
                onClick={() => {
                  onFilterType(type);
                  onBack();
                }}
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "#4A4A4A",
                }}
              >
                {label}
              </span>
            ))}
            <span
              className="nav-item"
              style={{
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "#4A4A4A",
              }}
            >
              Contact
            </span>
          </div>

          <div className="nav-cta-desktop">
            <BtnGold sm onClick={() => {}}>
              Book Site Visit
            </BtnGold>
          </div>

          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen(true)}
            style={{
              display: "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#1C1C1E",
              padding: 4,
            }}
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 36,
            }}
          >
            <div className="serif" style={{ fontSize: 20, color: "#D4AF37" }}>
              Walora Group
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#fff",
              }}
            >
              <X size={22} />
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {[
              { label: "Farm Estates", type: "Farm Estate" },
              { label: "Villas", type: "Villa" },
              { label: "All Properties", type: "All" },
              { label: "Contact", type: null },
            ].map(({ label, type }, i) => (
              <div
                key={label}
                onClick={() => {
                  setMenuOpen(false);
                  if (type) {
                    onFilterType(type);
                    onBack();
                  }
                }}
                style={{
                  fontSize: 28,
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 400,
                  color: "#fff",
                  padding: "14px 0",
                  borderBottom:
                    i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none",
                  cursor: "pointer",
                }}
              >
                {label}
              </div>
            ))}
          </div>
          <div style={{ marginTop: "auto", paddingTop: 32 }}>
            <BtnGold full icon={Phone}>
              Book Site Visit
            </BtnGold>
          </div>
        </div>
      )}
    </>
  );
};

// ─── PROPERTY CARD ─────────────────────────────────────────────────────────
const PropertyCard = ({ p, onView }) => {
  return (
    <div className="pc-card" onClick={() => onView(p)}>
      <img src={p.img} alt={p.name} className="pc-img" />
      <div
        style={{
          position: "absolute",
          top: 16,
          left: 16,
          zIndex: 4,
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 9,
          fontWeight: 500,
          letterSpacing: "2.5px",
          textTransform: "uppercase",
          color: "#fff",
          background: "rgba(255,255,255,0.11)",
          border: "0.5px solid rgba(255,255,255,0.22)",
          borderRadius: 99,
          padding: "5px 12px",
          backdropFilter: "blur(8px)",
        }}
      >
        {p.status}
      </div>

      <div className="pc-default">
        <h3
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 24,
            fontWeight: 600,
            color: "#fff",
            lineHeight: 1.2,
            marginBottom: 6,
          }}
        >
          {p.name}
        </h3>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 10,
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.5)",
          }}
        >
          <span
            style={{
              width: 4,
              height: 4,
              borderRadius: "50%",
              background: "#C9A84C",
              flexShrink: 0,
            }}
          />
          {p.location}
        </div>
      </div>
      <div className="pc-hover">
        <div className="pc-inner">
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 9,
              fontWeight: 600,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#C9A84C",
              marginBottom: 5,
            }}
          >
            {p.type} · {p.land}
          </div>
          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 34,
              fontWeight: 400,
              color: "#fff",
              lineHeight: 1,
              marginBottom: 4,
            }}
          >
            {p.price}
          </div>
          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 17,
              fontWeight: 300,
              color: "rgba(255,255,255,0.55)",
              marginBottom: 12,
            }}
          >
            {p.name}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              fontFamily: "'Jost', sans-serif",
              fontSize: 10,
              letterSpacing: "1px",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.42)",
              marginBottom: 14,
            }}
          >
            <MapPin size={11} color="#C9A84C" strokeWidth={1.5} />
            {p.location}
          </div>
          <div
            style={{
              width: 32,
              height: 0.5,
              background: "rgba(201,168,76,0.4)",
              marginBottom: 12,
            }}
          />
          <div style={{ display: "flex", marginBottom: 16 }}>
            {[
              { val: p.bedrooms, label: "Beds" },
              { val: p.bathrooms, label: "Baths" },
              { val: p.built, label: "Built" },
              { val: p.parking, label: "Park" },
            ].map(({ val, label }, i, arr) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                  paddingRight: i < arr.length - 1 ? 14 : 0,
                  marginRight: i < arr.length - 1 ? 14 : 0,
                  borderRight:
                    i < arr.length - 1
                      ? "0.5px solid rgba(255,255,255,0.10)"
                      : "none",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 17,
                    fontWeight: 500,
                    color: "#fff",
                    lineHeight: 1,
                  }}
                >
                  {val}
                </span>
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 8.5,
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.32)",
                  }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 12,
              borderTop: "0.5px solid rgba(201,168,76,0.18)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 9.5,
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.4)",
              }}
            >
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background:
                    p.status === "Ready to Move" ? "#4ade80" : "#fb923c",
                }}
              />
              {p.status}
            </div>
            <div className="pc-cta-arrow">
              <MoveRight size={14} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── LISTING PAGE ──────────────────────────────────────────────────────────
// NOTE: search/typeFilter/bedFilter are now controlled via props (lifted to
// the App component) so this component's filter state survives unmount when
// the user navigates to a detail page and back.
const ListingPage = ({
  onView,
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  bedFilter,
  setBedFilter,
}) => {
  const filtered = properties.filter((p) => {
    const q = search.toLowerCase();
    const matchQ =
      p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q);
    const matchT = typeFilter === "All" || p.type === typeFilter;
    const matchB = bedFilter === "Any" || p.bedrooms >= parseInt(bedFilter);
    return matchQ && matchT && matchB;
  });

  const inputStyle = {
    border: "1px solid rgba(0,0,0,0.10)",
    borderRadius: 10,
    padding: "12px 16px",
    fontSize: 13,
    fontFamily: "'DM Sans', sans-serif",
    background: "#fff",
    color: "#1C1C1E",
    width: "100%",
  };

  return (
    <div>
      {/* HERO */}
      <div
        className="hero-section"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=85")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "90px 36px 72px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            zIndex: 1,
          }}
        />
        <div
          className="anim-1 hero-inner"
          style={{ maxWidth: 640, position: "relative", zIndex: 3 }}
        >
          <Eyebrow>Bollywood AeroCity Resorts · NCR India</Eyebrow>
          <h1
            className="serif hero-h1"
            style={{
              fontSize: "clamp(36px,5vw,66px)",
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.1,
              marginTop: 14,
            }}
          >
            PREMIUM FARM ESTATES
            <br />
            <span style={{ color: "#D4AF37" }}>YAMUNA EXPRESSWAY</span>
          </h1>
          <span
            className="divider-gold"
            style={{ marginTop: 24, marginBottom: 20 }}
          />
          <p
            style={{
              color: "#E5E5E5",
              fontSize: 15,
              lineHeight: 1.8,
              maxWidth: 480,
            }}
          >
            YEIDA-approved green farm estates near Noida International Airport —
            handpicked for privacy, nature, and long-term appreciation in NCR's
            most promising growth corridor.
          </p>
          <div
            className="hero-btns"
            style={{ display: "flex", gap: 12, marginTop: 32 }}
          >
            <Link to="/about">
              <BtnGold icon={Search}>About Walora</BtnGold>
            </Link>
            <Link to="/contact">
              <BtnOutline icon={Phone}>Book Site Visit</BtnOutline>
            </Link>
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div
        className="filter-bar"
        style={{
          background: "#fff",
          borderBottom: "1px solid rgba(0,0,0,0.07)",
          padding: "16px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            display: "flex",
            gap: 10,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div style={{ position: "relative", flex: "1 1 200px", minWidth: 0 }}>
            <Search
              size={13}
              style={{
                position: "absolute",
                left: 13,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#9A9A9A",
              }}
            />
            <input
              className="input-field"
              style={{ ...inputStyle, paddingLeft: 36 }}
              placeholder="Search by name or plot size…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {[
            {
              label: "Type",
              value: typeFilter,
              onChange: setTypeFilter,
              opts: [
                ["All", "All Types"],
                ["Farm Estate", "Farm Estate"],
                ["Villa", "Villa"],
              ],
            },
            {
              label: "Plot Size",
              value: "",
              onChange: () => {},
              opts: [
                ["", "Any Size"],
                ["1000", "1000 Sq. Yds"],
                ["1500", "1500 Sq. Yds"],
                ["2000", "2000+ Sq. Yds"],
              ],
            },
            {
              label: "Beds",
              value: bedFilter,
              onChange: setBedFilter,
              opts: [
                ["Any", "Any Beds"],
                ["4", "4+ Beds"],
                ["5", "5+ Beds"],
                ["6", "6+ Beds"],
              ],
            },
          ].map(({ label, value, onChange, opts }) => (
            <div
              key={label}
              className="filter-select-wrap"
              style={{ position: "relative", flex: "1 1 130px", minWidth: 0 }}
            >
              <select
                className="input-field filter-select"
                style={{ ...inputStyle, paddingRight: 32 }}
                value={value}
                onChange={(e) => onChange(e.target.value)}
              >
                {opts.map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
          ))}
          <BtnGold icon={SlidersHorizontal} sm>
            Filter
          </BtnGold>
        </div>
      </div>

      {/* RESULTS */}
      <div
        className="results-pad"
        style={{ maxWidth: 1320, margin: "0 auto", padding: "48px 24px 72px" }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: 32,
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <Eyebrow>
              Exclusive Listings · Village Sarakpur, Yamuna Expressway
            </Eyebrow>
            <h2
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: "#1C1C1E",
                marginTop: 8,
                fontFamily: "'Jost',sans-serif",
              }}
            >
              {filtered.length} Premium Estates
            </h2>
          </div>
        </div>
        <div
          className="card-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 20,
          }}
        >
          {filtered.map((p) => (
            <PropertyCard key={p.id} p={p} onView={onView} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div
            style={{ textAlign: "center", padding: "80px 0", color: "#8A8A8A" }}
          >
            <p
              style={{
                fontSize: 18,
                fontFamily: "'Cormorant Garamond', serif",
                marginBottom: 8,
              }}
            >
              No estates match your search.
            </p>
            <p style={{ fontSize: 13 }}>
              Try adjusting your filters or search term.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── DETAIL PAGE ───────────────────────────────────────────────────────────
const DetailPage = ({ property: p, onBack, onView }) => {
  const [activeImg, setActiveImg] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const sameType = properties.filter((x) => x.id !== p.id && x.type === p.type);
  const otherType = properties.filter(
    (x) => x.id !== p.id && x.type !== p.type,
  );
  const similar = [...sameType, ...otherType].slice(0, 4);

  const mapSrc = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBVizdQeh3udy11xDc5Ao2YStR2gLc-rfc&q=Village+Sarakpur,+Dankaur,+Greater+Noida,+Uttar+Pradesh,+India&maptype=roadmap&zoom=13`;

  const inputStyle = {
    width: "100%",
    border: "1px solid rgba(0,0,0,0.10)",
    borderRadius: 10,
    padding: "13px 16px",
    fontSize: 13,
    fontFamily: "'DM Sans', sans-serif",
    background: "#F7F3EC",
    color: "#1C1C1E",
  };

  return (
    <div style={{ background: "#F7F3EC" }}>
      <div
        className="page-pad"
        style={{ maxWidth: 1320, margin: "0 auto", padding: "32px 24px 0" }}
      >
        {/* Back + Breadcrumb */}
        <div
          className="detail-back-bar"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 28,
          }}
        >
          <button
            onClick={() => {
              console.log("BACK BUTTON CLICKED - calling onBack now");
              onBack();
              console.log("onBack finished running");
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#8A8A8A",
              fontSize: 13,
              fontFamily: "'DM Sans', sans-serif",
              whiteSpace: "nowrap",
            }}
          >
            <ArrowLeft size={15} strokeWidth={2} />
            Back
          </button>
          <span
            className="detail-breadcrumb"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: "#C0B89A",
              fontSize: 13,
            }}
          >
            <ChevronRight size={12} color="#C0B89A" />
            <span
              style={{ cursor: "pointer", color: "#D4AF37" }}
              onClick={onBack}
            >
              {p.type}s
            </span>
            <ChevronRight size={12} color="#C0B89A" />
            <span style={{ color: "#1C1C1E", fontWeight: 500 }}>{p.name}</span>
          </span>
        </div>

        {/* Two-column hero */}
        <div
          className="detail-hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 400px",
            gap: 32,
            alignItems: "start",
            marginBottom: 64,
          }}
        >
          {/* Gallery */}
          <div>
            <div className="gallery-main" style={{ height: 460 }}>
              <img
                key={activeImg}
                src={p.gallery[activeImg]}
                alt={p.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  animation: "fadeUp 0.35s ease",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 18,
                  left: 18,
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap",
                }}
              >
                <TypeBadge type={p.type} />
                <StatusBadge status={p.status} />
              </div>
            </div>
            <div
              className="thumb-strip"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 8,
                marginTop: 10,
              }}
            >
              {p.gallery.map((img, i) => (
                <div
                  key={i}
                  className="thumb-item"
                  onClick={() => setActiveImg(i)}
                  style={{
                    height: 80,
                    borderRadius: 10,
                    overflow: "hidden",
                    border: `2px solid ${i === activeImg ? "#D4AF37" : "transparent"}`,
                    opacity: i === activeImg ? 1 : 0.55,
                  }}
                >
                  <img
                    src={img}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Info panel */}
          <div
            className="detail-sticky"
            style={{ position: "sticky", top: 80 }}
          >
            <h1
              className="serif"
              style={{
                fontSize: "clamp(26px,3.5vw,36px)",
                fontWeight: 500,
                color: "#1C1C1E",
                lineHeight: 1.15,
                marginBottom: 10,
              }}
            >
              {p.name}
            </h1>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                color: "#8A8A8A",
                fontSize: 13,
                marginBottom: 20,
              }}
            >
              <MapPin size={13} strokeWidth={2} color="#D4AF37" />
              {p.location}
            </div>
            <div
              className="price-box"
              style={{
                background: "#1C1C1E",
                borderRadius: 14,
                padding: "22px 24px",
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: "#8A8A8A",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  marginBottom: 5,
                }}
              >
                Plot Details
              </div>
              <div
                className="serif"
                style={{
                  fontSize: 36,
                  fontWeight: 600,
                  color: "#D4AF37",
                  lineHeight: 1,
                }}
              >
                {p.land}
              </div>
              <div style={{ fontSize: 12, color: "#6A6A6A", marginTop: 5 }}>
                {p.priceNote}
              </div>
            </div>
            <div
              className="spec-mini-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: 10,
                marginBottom: 18,
              }}
            >
              {[
                { Icon: Bed, label: "Bedrooms", val: p.bedrooms },
                { Icon: Bath, label: "Bathrooms", val: p.bathrooms },
                { Icon: Car, label: "Parking", val: p.parking },
                { Icon: TreePine, label: "Land", val: p.land },
                { Icon: Maximize2, label: "Built-up", val: p.built },
                { Icon: Calendar, label: "Year", val: p.yearBuilt },
              ].map(({ Icon, label, val }) => (
                <div
                  key={label}
                  className="spec-mini-card"
                  style={{
                    background: "#fff",
                    borderRadius: 10,
                    padding: "12px 10px",
                    textAlign: "center",
                    border: "1px solid rgba(0,0,0,0.06)",
                  }}
                >
                  <Icon
                    size={15}
                    strokeWidth={1.5}
                    color="#D4AF37"
                    style={{ margin: "0 auto 5px" }}
                  />
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#1C1C1E",
                      fontFamily: "'Cormorant Garamond', serif",
                    }}
                  >
                    {val}
                  </div>
                  <div
                    style={{
                      fontSize: 9,
                      color: "#A0A0A0",
                      textTransform: "uppercase",
                      letterSpacing: "0.8px",
                      marginTop: 2,
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                marginBottom: 18,
              }}
            >
              <Link to="/contact">
                <BtnOutline full icon={Phone}>
                  Book Site Visit
                </BtnOutline>
              </Link>
            </div>
            <div
              className="trust-row"
              style={{
                display: "flex",
                justifyContent: "space-around",
                paddingTop: 14,
                borderTop: "1px solid rgba(0,0,0,0.07)",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              {["YEIDA Approved", "Clear Title", "Govt. Electricity"].map(
                (b) => (
                  <div
                    key={b}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 11,
                      color: "#6A6A6A",
                    }}
                  >
                    <CheckCircle2 size={11} color="#D4AF37" />
                    {b}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>

      {/* OVERVIEW + SPECS */}
      <div
        style={{
          background: "#fff",
          borderTop: "1px solid rgba(0,0,0,0.06)",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div
          className="specs-form-grid page-pad"
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "56px 24px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 60,
          }}
        >
          <div>
            <Eyebrow>The Estate</Eyebrow>
            <GoldDivider />
            <h2
              className="serif section-title"
              style={{
                fontSize: 34,
                fontWeight: 400,
                color: "#1C1C1E",
                lineHeight: 1.3,
                marginBottom: 22,
              }}
            >
              Not Just a Plot —{" "}
              <span style={{ color: "#D4AF37" }}>A Private Estate</span>
            </h2>
            <p style={{ fontSize: 15, color: "#5A5A5A", lineHeight: 1.85 }}>
              {p.longDesc}
            </p>
          </div>
          <div>
            <Eyebrow>Specifications</Eyebrow>
            <GoldDivider />
            <div
              style={{
                borderRadius: 14,
                overflow: "hidden",
                border: "1px solid rgba(0,0,0,0.07)",
              }}
            >
              {[
                ["Property Type", p.type],
                ["Status", p.status],
                ["Land Area", p.land],
                ["Built-up Area", p.built],
                ["Bedrooms", p.bedrooms],
                ["Bathrooms", p.bathrooms],
                ["Furnishing", p.furnishing],
                ["Year", p.yearBuilt],
              ].map(([k, v], i) => (
                <div
                  key={k}
                  className="spec-row"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "13px 18px",
                    background: i % 2 === 0 ? "#FAFAF7" : "#fff",
                    borderBottom: i < 7 ? "1px solid rgba(0,0,0,0.05)" : "none",
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      color: "#9A9A9A",
                      textTransform: "uppercase",
                      letterSpacing: "0.8px",
                    }}
                  >
                    {k}
                  </span>
                  <span
                    style={{ fontSize: 13, fontWeight: 600, color: "#1C1C1E" }}
                  >
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AMENITIES */}
      <div
        className="page-pad"
        style={{ maxWidth: 1320, margin: "0 auto", padding: "56px 24px" }}
      >
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <Eyebrow center>Community Amenities</Eyebrow>
          <GoldDivider center />
          <h2
            className="serif section-title"
            style={{ fontSize: 34, fontWeight: 500, color: "#1C1C1E" }}
          >
            Luxury Rooted in Nature
          </h2>
        </div>
        <div
          className="amenities-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
            gap: 12,
          }}
        >
          {amenities.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="amenity-chip"
              style={{
                background: "#fff",
                borderRadius: 14,
                border: "1px solid rgba(0,0,0,0.07)",
                padding: "20px 14px",
                textAlign: "center",
              }}
            >
              <Icon
                size={20}
                strokeWidth={1.5}
                color="#D4AF37"
                style={{ margin: "0 auto 8px", display: "block" }}
              />
              <div
                style={{
                  fontSize: 12,
                  color: "#3A3A3A",
                  fontWeight: 500,
                  lineHeight: 1.3,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LOCATION + INVESTMENT */}
      <div
        style={{ background: "#fff", borderTop: "1px solid rgba(0,0,0,0.06)" }}
      >
        <div
          className="location-invest-grid page-pad"
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "56px 24px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 52,
          }}
        >
          <div>
            <Eyebrow>Where You'll Live</Eyebrow>
            <GoldDivider />
            <h2
              className="serif section-title"
              style={{
                fontSize: 30,
                fontWeight: 500,
                color: "#1C1C1E",
                marginBottom: 22,
              }}
            >
              Location & Connectivity
            </h2>

            <div
              style={{
                borderRadius: 14,
                overflow: "hidden",
                marginBottom: 18,
                border: "1px solid rgba(212,175,55,0.25)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
              }}
            >
              <iframe
                className="map-iframe"
                title={`Map - ${p.name}`}
                src={mapSrc}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 16,
                padding: "10px 14px",
                background: "#F7F3EC",
                borderRadius: 10,
                border: "1px solid rgba(212,175,55,0.18)",
              }}
            >
              <MapPin
                size={13}
                color="#D4AF37"
                strokeWidth={1.8}
                style={{ flexShrink: 0 }}
              />
              <span style={{ fontSize: 12, color: "#4A4A4A" }}>
                Village Sarakpur, G.B. Nagar, Near Dankaur, Yamuna Expressway
                Region
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {(p.nearbyPlaces || []).map(({ Icon, cat, places }) => (
                <div
                  key={cat}
                  style={{
                    display: "flex",
                    gap: 12,
                    padding: "11px 14px",
                    background: "#F7F3EC",
                    borderRadius: 10,
                  }}
                >
                  <Icon
                    size={15}
                    color="#D4AF37"
                    strokeWidth={1.5}
                    style={{ flexShrink: 0, marginTop: 1 }}
                  />
                  <div>
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#1C1C1E",
                        marginBottom: 2,
                      }}
                    >
                      {cat}
                    </div>
                    <div style={{ fontSize: 11, color: "#8A8A8A" }}>
                      {places}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>Why Invest</Eyebrow>
            <GoldDivider />
            <h2
              className="serif section-title"
              style={{
                fontSize: 30,
                fontWeight: 500,
                color: "#1C1C1E",
                marginBottom: 22,
              }}
            >
              Investment Case
            </h2>
            <div
              className="invest-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
              }}
            >
              {(p.investment || []).map(({ Icon, val, label }) => (
                <div
                  key={label}
                  className="invest-card"
                  style={{
                    background: "#1C1C1E",
                    borderRadius: 14,
                    padding: "18px 16px",
                    border: "1px solid rgba(212,175,55,0.15)",
                  }}
                >
                  <Icon
                    size={16}
                    color="#D4AF37"
                    strokeWidth={1.5}
                    style={{ marginBottom: 8 }}
                  />
                  <div
                    className="serif"
                    style={{
                      fontSize: 24,
                      fontWeight: 600,
                      color: "#D4AF37",
                      lineHeight: 1,
                    }}
                  >
                    {val}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: "#6A6A6A",
                      marginTop: 5,
                      textTransform: "uppercase",
                      letterSpacing: "0.8px",
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ADVISOR + FORM */}
      <div
        className="page-pad"
        style={{ maxWidth: 1320, margin: "0 auto", padding: "56px 24px" }}
      >
        <div
          className="advisor-form-grid"
          style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 24 }}
        >
          <div
            className="advisor-card"
            style={{
              background: "#fff",
              borderRadius: 18,
              border: "1px solid rgba(0,0,0,0.07)",
              padding: "28px 24px",
              height: "fit-content",
            }}
          >
            <Eyebrow>Your Advisor</Eyebrow>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                margin: "18px 0",
              }}
            >
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: "50%",
                  background: "#1C1C1E",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span
                  className="serif"
                  style={{ fontSize: 20, color: "#D4AF37", fontWeight: 600 }}
                >
                  WG
                </span>
              </div>
              <div>
                <div
                  className="serif"
                  style={{ fontSize: 19, fontWeight: 600, color: "#1C1C1E" }}
                >
                  Walora Group
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "#D4AF37",
                    fontWeight: 500,
                    marginTop: 2,
                  }}
                >
                  Estate Sales · Yamuna Expressway
                </div>
                <div style={{ display: "flex", gap: 2, marginTop: 5 }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={10} fill="#D4AF37" color="#D4AF37" />
                  ))}
                  <span
                    style={{ fontSize: 11, color: "#9A9A9A", marginLeft: 4 }}
                  >
                    4.9 / 5
                  </span>
                </div>
              </div>
            </div>
            <div
              style={{
                borderTop: "1px solid rgba(0,0,0,0.07)",
                paddingTop: 18,
                display: "flex",
                flexDirection: "column",
                gap: 10,
                marginBottom: 20,
              }}
            >
              {[
                { Icon: Phone, val: "Contact via waloragroup.com" },
                { Icon: Mail, val: "waloragroup" },
                { Icon: MessageSquare, val: "WhatsApp Available" },
                { Icon: Clock, val: "Mon–Sat, 9am–7pm IST" },
              ].map(({ Icon, val }) => (
                <div
                  key={val}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 12,
                    color: "#4A4A4A",
                  }}
                >
                  <Icon size={13} color="#D4AF37" strokeWidth={1.8} />
                  {val}
                </div>
              ))}
            </div>
            <BtnGold full icon={User}>
              Book a Site Visit
            </BtnGold>
          </div>

          <div
            className="form-card"
            style={{
              background: "#fff",
              borderRadius: 18,
              border: "1px solid rgba(0,0,0,0.07)",
              padding: "32px 28px",
            }}
          >
            <Eyebrow>Get in Touch</Eyebrow>
            <h3
              className="serif"
              style={{
                fontSize: 28,
                fontWeight: 500,
                color: "#1C1C1E",
                marginTop: 8,
                marginBottom: 24,
              }}
            >
              Request a Private Site Visit
            </h3>
            <div
              className="form-2col"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
              }}
            >
              {[
                {
                  key: "name",
                  label: "Full Name",
                  placeholder: "Your full name",
                  type: "text",
                },
                {
                  key: "email",
                  label: "Email",
                  placeholder: "Email address",
                  type: "email",
                },
                {
                  key: "phone",
                  label: "Phone",
                  placeholder: "+91 XXXXX XXXXX",
                  type: "tel",
                },
              ].map(({ key, label, placeholder, type }) => (
                <div key={key}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 10,
                      color: "#B0B0B0",
                      textTransform: "uppercase",
                      letterSpacing: "2px",
                      marginBottom: 7,
                    }}
                  >
                    {label}
                  </label>
                  <input
                    className="input-field"
                    type={type}
                    placeholder={placeholder}
                    value={formData[key]}
                    onChange={(e) =>
                      setFormData({ ...formData, [key]: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>
              ))}
              <div style={{ gridColumn: "1/-1" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: 10,
                    color: "#B0B0B0",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                    marginBottom: 7,
                  }}
                >
                  Message
                </label>
                <textarea
                  className="input-field"
                  rows={4}
                  placeholder="Tell us your preferred plot size (1000 / 1500 / 2000 / 2500 Sq. Yards) or any specific requirements…"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </div>
            </div>
            <div style={{ marginTop: 18 }}>
              <BtnGold full icon={Mail}>
                Send Enquiry to Walora Group
              </BtnGold>
            </div>
            <p
              style={{
                fontSize: 11,
                color: "#C0C0C0",
                textAlign: "center",
                marginTop: 12,
              }}
            >
              We respond within 2 business hours · 100% confidential · Village
              Sarakpur, Near Dankaur
            </p>
          </div>
        </div>
      </div>

      {/* SIMILAR ESTATES */}
      <div
        style={{
          background: "#fff",
          borderTop: "1px solid rgba(0,0,0,0.06)",
          padding: "56px 24px",
        }}
      >
        <div className="page-pad" style={{ maxWidth: 1320, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: 32,
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div>
              <Eyebrow>Explore More</Eyebrow>
              <GoldDivider />
              <h2
                className="serif section-title"
                style={{ fontSize: 34, fontWeight: 500, color: "#1C1C1E" }}
              >
                Similar Estates
              </h2>
            </div>
            <BtnOutline icon={MoveRight} onClick={onBack}>
              View All
            </BtnOutline>
          </div>
          <div
            className="similar-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px,1fr))",
              gap: 20,
            }}
          >
            {similar.map((x) => (
              <PropertyCard key={x.id} p={x} onView={onView} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── FOOTER ────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer style={{ background: "#111113", padding: "48px 24px 24px" }}>
    <div
      className="footer-grid"
      style={{
        maxWidth: 1320,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr 1fr",
        gap: 36,
        marginBottom: 40,
        color: "#6A6A6A",
      }}
    >
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              background: "#D4AF37",
              borderRadius: 7,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "#fff", fontSize: 12 }}>◆</span>
          </div>
          <span className="serif" style={{ fontSize: 17, color: "#fff" }}>
            Walora Group
          </span>
        </div>
        <p style={{ fontSize: 13, lineHeight: 1.8, maxWidth: 240 }}>
          Premium green farm estates along the Yamuna Expressway corridor —
          YEIDA approved, nature-integrated, and built for generational wealth.
        </p>
        <p
          style={{
            fontSize: 12,
            color: "#4A4A4A",
            marginTop: 12,
            lineHeight: 1.7,
          }}
        >
          Village Sarakpur, G.B. Nagar
          <br />
          Near Dankaur, Yamuna Expressway
          <br />
          Region India
        </p>
        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          {/* SVG social icons — no lucide for social */}
          <a
            href="https://www.waloragroup.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#6A6A6A",
              textDecoration: "none",
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#6A6A6A",
              textDecoration: "none",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#6A6A6A",
              textDecoration: "none",
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </div>
      </div>
      <div className="footer-links-row">
        {[
          {
            title: "Estates",
            links: [
              "Farm Estate 1000",
              "Farm Estate 1500",
              "Farm Estate 2000",
              "Grand Estate 2500",
            ],
          },
          {
            title: "Company",
            links: [
              "About Walora",
              "Our Philosophy",
              "YEIDA Approval",
              "Careers",
            ],
          },
          {
            title: "Support",
            links: [
              "Contact Us",
              "Book Site Visit",
              "Privacy Policy",
              "Disclaimer",
            ],
          },
        ].map(({ title, links }) => (
          <div key={title} style={{ display: "contents" }}>
            <div>
              <div
                style={{
                  fontSize: 10,
                  color: "#D4AF37",
                  fontWeight: 600,
                  letterSpacing: "2.5px",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                {title}
              </div>
              {links.map((l) => (
                <div
                  key={l}
                  className="nav-item"
                  style={{ fontSize: 13, marginBottom: 9, color: "#6A6A6A" }}
                >
                  {l}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
    <div
      style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        paddingTop: 22,
        maxWidth: 1320,
        margin: "0 auto",
      }}
    >
      <p
        style={{
          fontSize: 11,
          color: "#3A3A3A",
          lineHeight: 1.7,
          marginBottom: 14,
        }}
      >
        <strong style={{ color: "#5A5A5A" }}>Disclaimer:</strong> This content
        is for information purposes only and does not constitute an offer or
        invitation for sale. All details, images, and specifications are
        conceptual and subject to change. Please refer to the official agreement
        and concerned authorities before making any booking or investment.
      </p>
      <div
        className="footer-bottom"
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <span style={{ fontSize: 12, color: "#4A4A4A" }}>
          © 2026 Walora Group Pvt. Ltd. All rights reserved.
        </span>
        <span style={{ fontSize: 12, color: "#D4AF37", letterSpacing: "1px" }}>
          www.waloragroup.com ◆
        </span>
      </div>
    </div>
  </footer>
);

// ─── APP ───────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("listing");
  const [selected, setSelected] = useState(null);

  // Lifted listing-page state — keeping this in App (instead of inside
  // ListingPage) means it survives ListingPage unmounting when we navigate
  // to a detail page. Without this, "Back" would always land on a fresh,
  // unfiltered listing page (feeling like it went "home").
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [bedFilter, setBedFilter] = useState("Any");

  // Remembers where the user was scrolled to on the listing page so "Back"
  // restores that position instead of jumping to the top.
  const [listingScrollY, setListingScrollY] = useState(0);

  const goDetail = (p) => {
    setListingScrollY(window.scrollY);
    setSelected(p);
    setPage("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setPage("listing");
    // Wait a tick for ListingPage to mount/render before restoring scroll.
    requestAnimationFrame(() => {
      window.scrollTo({ top: listingScrollY, behavior: "auto" });
    });
  };

  return (
    <>
      <GlobalStyles />
      <div style={{ minHeight: "100vh", background: "#F7F3EC" }}>
        {/* <Navbar onBack={goBack} onFilterType={setTypeFilter} /> */}
        {page === "listing" && (
          <ListingPage
            onView={goDetail}
            search={search}
            setSearch={setSearch}
            typeFilter={typeFilter}
            setTypeFilter={setTypeFilter}
            bedFilter={bedFilter}
            setBedFilter={setBedFilter}
          />
        )}
        {page === "detail" && selected && (
          <DetailPage property={selected} onBack={goBack} onView={goDetail} />
        )}
        {/* <Footer /> */}
      </div>
    </>
  );
}
