import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { GlassWater, Music, Sparkles, ArrowRight } from 'lucide-react';

const eventServices = [
  {
    title: 'Nightlife & Clubs',
    description: 'High-energy coverage for clubs and bars, capturing the atmosphere, the crowd, and the DJ.',
    icon: Music,
  },
  {
    title: 'Private Parties',
    description: 'Birthdays, anniversaries, and exclusive private events with a focus on candid, stylish moments.',
    icon: GlassWater,
  },
  {
    title: 'Premium Socials',
    description: 'Luxury brand launches, corporate socials, and high-end networking events.',
    icon: Sparkles,
  },
];

const eventGallery = [
  'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1514525253361-bee8718a74a2?auto=format&fit=crop&q=80&w=800',
];

export default function Events() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=2000"
            alt="Events Hero"
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent-red uppercase tracking-[0.4em] text-sm font-bold mb-4"
          >
            Luxury & Atmosphere
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-8xl font-serif font-bold mb-6"
          >
            Event Photography
          </motion.h1>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {eventServices.map((service, i) => (
              <div key={i} className="space-y-6 group">
                <div className="bg-white/5 p-6 w-fit group-hover:bg-accent-red transition-colors duration-500">
                  <service.icon size={32} />
                </div>
                <h3 className="text-2xl font-serif">{service.title}</h3>
                <p className="text-white/50 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 px-6 bg-[#050505]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
            {eventGallery.map((url, i) => (
              <div key={i} className={i % 2 === 0 ? 'mt-8' : ''}>
                <img
                  src={url}
                  alt={`Event ${i}`}
                  className="w-full h-80 object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">
              Unforgettable <br />
              <span className="text-accent-red italic">Nights.</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed">
              From the high-energy pulse of the dance floor to the intimate moments of a private celebration, I specialize in capturing the atmosphere and stylish visuals that define premium events. My focus is on candid moments and the energy that makes your night unique.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-widest hover:text-accent-red transition-colors"
            >
              Book an Event <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
