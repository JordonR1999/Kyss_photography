import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, PartyPopper, Star, ShieldCheck, Zap } from 'lucide-react';

const portfolioPreview = [
  { id: 1, url: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800', category: 'Sports' },
  { id: 2, url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800', category: 'Events' },
  { id: 3, url: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=800', category: 'Sports' },
  { id: 4, url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800', category: 'Events' },
  { id: 5, url: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&q=80&w=800', category: 'Sports' },
  { id: 6, url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800', category: 'Events' },
];

const testimonials = [
  { name: 'James O.', role: 'Athlete', text: 'Kyss captured the intensity of the final match like no one else. The shots are cinematic and powerful.' },
  { name: 'Sarah L.', role: 'Event Planner', text: 'The energy in the photos from our club night was incredible. Truly premium service.' },
  { name: 'Mark T.', role: 'Fitness Coach', text: 'Professional, reliable, and has a great eye for detail. Highly recommend for athlete portraits.' },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-serif font-bold leading-tight mb-6 tracking-tighter"
          >
            From game-winning moments <br />
            <span className="text-accent-red italic">to unforgettable nights.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto font-light tracking-wide"
          >
            Premium sports and event photography based in Dublin.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/portfolio"
              className="bg-white text-black px-10 py-4 font-bold uppercase tracking-widest hover:bg-accent-red hover:text-white transition-all flex items-center justify-center gap-2"
            >
              View Portfolio <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="border border-white/30 text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
            >
              Book Now
            </Link>
          </motion.div>
        </div>
      </section>

      {/* What are you looking for? */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-serif text-center mb-16">What are you looking for?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link to="/sports" className="group relative h-[500px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1461896704190-321aa77a5c8f?auto=format&fit=crop&q=80&w=1000"
                alt="Sports Photography"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-10 left-10">
                <Trophy className="text-accent-red mb-4" size={40} />
                <h3 className="text-4xl font-serif mb-2">Sports Photography</h3>
                <p className="text-white/70 uppercase tracking-widest text-sm">Intensity & Emotion</p>
              </div>
            </Link>
            <Link to="/events" className="group relative h-[500px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000"
                alt="Event Photography"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-10 left-10">
                <PartyPopper className="text-accent-red mb-4" size={40} />
                <h3 className="text-4xl font-serif mb-2">Event Photography</h3>
                <p className="text-white/70 uppercase tracking-widest text-sm">Luxury & Atmosphere</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24 px-6 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <p className="text-accent-red uppercase tracking-[0.3em] text-xs font-bold mb-2">The Work</p>
              <h2 className="text-4xl md:text-6xl font-serif">Strongest Moments</h2>
            </div>
            <Link to="/portfolio" className="text-white/50 hover:text-white uppercase tracking-widest text-sm transition-colors hidden md:block">
              View All Work
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {portfolioPreview.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ y: -10 }}
                className="relative aspect-[4/5] overflow-hidden group"
              >
                <img
                  src={item.url}
                  alt={item.category}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="border border-white px-6 py-2 text-xs uppercase tracking-widest">View</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1551316679-9c6ae9dec224?auto=format&fit=crop&q=80&w=800"
              alt="Photographer at work"
              className="w-full h-[600px] object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 bg-accent-red p-8 hidden md:block">
              <p className="text-4xl font-serif font-bold">100+</p>
              <p className="text-xs uppercase tracking-widest font-bold">Shoots Completed</p>
            </div>
          </div>
          <div className="space-y-12">
            <div>
              <p className="text-accent-red uppercase tracking-[0.3em] text-xs font-bold mb-2">The Edge</p>
              <h2 className="text-4xl md:text-6xl font-serif mb-6">Why Kyss_Photography?</h2>
            </div>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="bg-white/5 p-4 h-fit">
                  <Zap className="text-accent-red" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-serif mb-2">Cinematic Editing Style</h4>
                  <p className="text-white/50 leading-relaxed">High-contrast, moody, and premium visuals that stand out from the crowd.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="bg-white/5 p-4 h-fit">
                  <Star className="text-accent-red" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-serif mb-2">Focus on Energy</h4>
                  <p className="text-white/50 leading-relaxed">Capturing real moments, raw emotion, and the true atmosphere of the event.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="bg-white/5 p-4 h-fit">
                  <ShieldCheck className="text-accent-red" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-serif mb-2">Professional Service</h4>
                  <p className="text-white/50 leading-relaxed">Reliable, punctual, and dedicated to delivering the highest quality content.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-serif text-center mb-16 italic">"The Work Speaks for Itself"</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-card p-10 space-y-6">
                <p className="text-white/80 italic leading-relaxed">"{t.text}"</p>
                <div>
                  <p className="font-bold text-white">{t.name}</p>
                  <p className="text-accent-red text-xs uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 bg-black text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-red/20 rounded-full blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-7xl font-serif mb-8">Let's create something <span className="italic text-accent-red">unforgettable.</span></h2>
          <p className="text-white/50 mb-12 text-lg">Limited bookings available for the upcoming season. Secure your date now.</p>
          <Link
            to="/contact"
            className="bg-white text-black px-12 py-5 font-bold uppercase tracking-widest hover:bg-accent-red hover:text-white transition-all inline-block"
          >
            Book Your Shoot
          </Link>
        </div>
      </section>
    </div>
  );
}
