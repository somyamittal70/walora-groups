import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { UNSPLASH } from '../data/properties';
import { Link } from 'react-router-dom';

const SERVICES = [
  {
    title: 'Buy',
    headline: 'Own Your Private Farm Estate',
    desc: 'Secure your slice of NCR\'s most promising future corridor — Yamuna Expressway Region, near Noida International Airport. We offer premium green farm estates starting from 1000 Sq. Yards, surrounded by mango and guava orchards inside a fully approved gated development. Our team guides you through every step, from site visit and legal verification to final possession.',
    items: [
      'Signature Luxury Farm Villas',
      'Multi-Generational Estates',
      'Resort-Style Farmhouses',
      'Organic Farming Spaces',
    ],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=85",
    reverse: false,
  },

  {
    title: 'Rent',
    headline: 'Premium Weekend Retreats, On Your Terms',
    desc: 'Escape the city and immerse yourself in a nature-rooted luxury experience at Bollywood AeroCity Resorts. Whether you need a weekend getaway, a private celebration space, or a seasonal retreat, our farmhouse rentals offer unmatched privacy, open green spaces, and resort-style comfort just 15 mins from Noida International Airport.',
    items: [
      'Weekend Farmhouse Rentals',
      'Private Party Lawn Bookings',
      'Holiday Estate Retreats',
      'Long-Term Farm Leasing',
    ],
    image: "https://images.unsplash.com/photo-1558030929-66237a030c98?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZmFybWhvdXNlJTIwcmVudGFsfGVufDB8fDB8fHww",
    reverse: true,
  },

  {
    title: 'Sell',
    headline: 'Achieve Maximum Returns on Your Estate',
    desc: 'Looking to sell your farm estate or plot in the Yamuna Expressway corridor? We connect verified sellers with a strong network of qualified buyers seeking premium NCR farmhouse investments. With strategic marketing, professional property showcasing, and expert negotiation, we ensure optimal visibility and the best possible return on your asset.',
    items: [
      'Farm Estate Resale',
      'Plot Resale & Transfer',
      'Professional Property Marketing',
      'Verified Buyer Network Access',
    ],
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=85",
    reverse: false,
  },

  {
    title: 'Invest',
    headline: 'Smart Investment in NCR\'s Growth Corridor',
    desc: 'Bollywood AeroCity Resorts sits at the intersection of three mega catalysts — Noida International Airport, YEIDA\'s 1,000-acre Film City, and the New Noida Mega Expansion. Our investment advisory team helps you identify the right plot size and position for maximum long-term appreciation in one of Delhi NCR\'s most future-ready corridors.',
    items: [
      'Farm Estate Investment Advisory',
      'Film City Corridor Appreciation',
      'Plot Portfolio Planning',
      'YEIDA Approved Land Investments',
    ],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=85",
    reverse: true,
  },

  {
    title: 'Manage',
    headline: 'Complete Estate Care, Year-Round',
    desc: 'Your farm estate at Bollywood AeroCity Resorts is maintained to the highest standards even when you\'re away. From orchard upkeep and RCC road maintenance to 24/7 CCTV monitoring, security guard coordination, and facility office support — our on-site management team keeps your property in perfect condition, always.',
    items: [
      'Orchard & Landscape Maintenance',
      '24/7 CCTV & Security Coordination',
      'Facility & Maintenance Office Support',
      'Rental & Caretaker Management',
    ],
    image: "https://media.istockphoto.com/id/1923228915/photo/solar-panels-in-a-rooftop.jpg?s=612x612&w=0&k=20&c=T9emHD9SxzCX1PFttFay7-mqU9hPH0JI574E_tp0vt0=",
    reverse: false,
  },
];

const Services = () => (
  <>
    {/* Hero */}
    <section className="relative h-[55vh] min-h-[300px] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&q=85"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1A202C]/75" />
      </div>
      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 lg:pb-15 w-full">
        <h1 className="font-[Cormorant_Garamond] text-4xl sm:text-5xl lg:text-7xl font-light text-white">
          OUR SERVICES
        </h1>
        <p className="mt-3 max-w-2xl text-white/80 font-[Jost] text-sm sm:text-base md:text-lg leading-relaxed">
          From buying your first farm estate to managing a multi-plot portfolio — Walora Group
          offers a complete suite of luxury real estate services across the Yamuna Expressway
          corridor, NCR.
        </p>
      </div>
    </section>

    {/* Service Sections */}
    {SERVICES.map((srv, i) => (
      <section key={srv.title} className={`py-14 sm:py-18 lg:py-24 ${i % 2 === 0 ? 'bg-white' : 'bg-[#F7FAFC]'}`}>
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex flex-col gap-10 lg:gap-16 lg:items-center
            ${srv.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: srv.reverse ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:w-1/2 relative overflow-hidden"
              style={{ borderTopRightRadius: 60, borderBottomLeftRadius: 60 }}
            >
              <div className="img-zoom-wrap">
                <img
                  src={srv.image}
                  alt={srv.title}
                  className="w-full h-[260px] sm:h-[340px] lg:h-[420px] object-cover img-inner"
                  style={{ borderTopRightRadius: 60, borderBottomLeftRadius: 60 }}
                />
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: srv.reverse ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:w-1/2"
            >
              <div className="flex items-center gap-3 mb-4 sm:mb-5">
                <span className="w-8 sm:w-10 h-px bg-[#D4AF37]" />
                <span className="text-[#D4AF37] text-[10px] tracking-[0.25em] uppercase">{srv.title}</span>
              </div>
              <h2 className="font-[Cormorant_Garamond] text-2xl sm:text-3xl font-semibold text-[#1A202C] mb-4 sm:mb-5 uppercase">
                {srv.headline}
              </h2>
              <p className="text-[#2D3748]/70 font-[Jost] font-light text-sm sm:text-base leading-relaxed mb-6 sm:mb-7">
                {srv.desc}
              </p>
              <ul className="space-y-2 mb-7 sm:mb-8">
                {srv.items.map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-[#2D3748]/70">
                    <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/contact">
                <button className="flex items-center gap-2 border-b-2 border-[#D4AF37] pb-1 text-[10px] tracking-widest uppercase text-[#1A202C] hover:text-[#D4AF37] transition-colors group">
                  Enquire Now
                  <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    ))}
  </>
);

export default Services;