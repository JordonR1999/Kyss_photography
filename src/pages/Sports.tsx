import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Camera, Users, Trophy, ArrowRight } from 'lucide-react';

const sportsServices = [
  {
    title: 'Match Day Coverage',
    description: 'Full game coverage capturing every high-intensity moment, celebration, and emotion.',
    icon: Trophy,
  },
  {
    title: 'Athlete Portrait Sessions',
    description: 'Premium studio or on-location portraits designed to showcase your physique and personality.',
    icon: Camera,
  },
  {
    title: 'Team Media Days',
    description: 'Professional content days for teams, including headshots, action shots, and social media assets.',
    icon: Users,
  },
];

const sportsGallery = [
  'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&q=80&w=800',
];

export default function Sports() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1530549387074-d56a99e142e0?auto=format&fit=crop&q=80&w=2000"
            alt="Sports Hero"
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
            Intensity & Emotion
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-8xl font-serif font-bold mb-6"
          >
            Sports Photography
          </motion.h1>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {sportsServices.map((service, i) => (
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
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">
              Capturing Peak <br />
              <span className="text-accent-red italic">Performance.</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed">
              Sports is more than just a game. It's about the sweat, the focus, and the split-second decisions that define greatness. My approach to sports photography is to get in the middle of the action, capturing the raw intensity that spectators often miss.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-widest hover:text-accent-red transition-colors"
            >
              Book a Session <ArrowRight size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {sportsGallery.map((url, i) => (
              <div key={i} className={i % 2 === 1 ? 'mt-8' : ''}>
                <img
                  src={url}
                  alt={`Sports ${i}`}
                  className="w-full h-80 object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
