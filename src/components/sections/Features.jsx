import { motion } from 'framer-motion';
import { Shield, Award, Clock, HeartHandshake, TrendingUp, Key } from 'lucide-react';

const FEATURES = [
  { icon: Award, title: 'Curated Luxury', desc: 'Every listing hand-selected for quality, exclusivity, and investment potential.' },
  { icon: Shield, title: 'Trusted Advisory', desc: 'Transparent dealings backed by 12+ years of Delhi NCR real estate expertise.' },
  { icon: TrendingUp, title: 'High ROI Focus', desc: 'Farmhouse and villa investments with proven capital appreciation.' },
  { icon: Clock, title: 'Concierge Service', desc: '24/7 dedicated relationship managers for a seamless experience.' },
  { icon: HeartHandshake, title: 'End-to-End Support', desc: 'From search to possession — legal, financial, and interior guidance.' },
  { icon: Key, title: 'Exclusive Access', desc: 'Off-market properties and first-access to premium new launches.' },
];

const Features = () => {
  return (
    <section className="py-24 bg-[#F7FAFC] relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
      <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full bg-[#D4AF37]/5 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full bg-[#2D3748]/5 blur-3xl" />

      <div className="max-w-[1380px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`group relative p-8 border transition-all duration-400 cursor-default gold-border-card
                ${i % 3 === 1 ? 'md:translate-y-6' : ''}
              `}
              style={{ background: i % 2 === 0 ? '#fff' : '#1A202C' }}
            >
              {/* Icon */}
              <div className={`w-12 h-12 flex items-center justify-center mb-6 border ${i % 2 === 0 ? 'border-[#D4AF37]/30 bg-[#D4AF37]/5' : 'border-[#D4AF37]/20 bg-[#D4AF37]/10'}`}>
                <feat.icon size={20} className="text-[#D4AF37]" />
              </div>

              <h3 className={`font-[Cormorant_Garamond] text-xl font-medium mb-3 ${i % 2 === 0 ? 'text-[#1A202C]' : 'text-white'}`}>
                {feat.title}
              </h3>
              <p className={`text-sm font-[Jost] font-light leading-relaxed ${i % 2 === 0 ? 'text-[#2D3748]/60' : 'text-white/60'}`}>
                {feat.desc}
              </p>

              {/* Hover gold accent */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#C49B2A] scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;