import { motion } from 'motion/react';
import { Instagram, Mail, MapPin } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1551316679-9c6ae9dec224?auto=format&fit=crop&q=80&w=800"
            alt="Photographer"
            className="w-full h-[700px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -right-6 bg-accent-red p-8 hidden md:block">
            <p className="text-lg font-serif italic">"Capturing the energy that defines you."</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div>
            <p className="text-accent-red uppercase tracking-[0.4em] text-sm font-bold mb-4">The Story</p>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">About Kyss</h1>
          </div>
          
          <div className="space-y-6 text-white/70 text-lg leading-relaxed font-light">
            <p>
              I'm a Dublin-based photographer with a passion for capturing the raw intensity of sports and the vibrant energy of nightlife. My journey started on the sidelines of local football matches, where I realized that the best shots aren't just about the action—they're about the emotion behind it.
            </p>
            <p>
              Kyss_Photography was born from a desire to provide cinematic, high-contrast visuals that feel premium and professional. Whether you're an athlete looking to document your peak performance or a brand hosting an exclusive event, my goal is to create something unforgettable.
            </p>
            <p>
              My approach is simple: I focus on real moments. No stiff poses, no forced smiles. Just the energy, the atmosphere, and the story of the night.
            </p>
          </div>

          <div className="pt-8 space-y-4">
            <div className="flex items-center gap-4 text-white/80">
              <MapPin className="text-accent-red" size={20} />
              <span>Based in Dublin, Ireland</span>
            </div>
            <div className="flex items-center gap-4 text-white/80">
              <Instagram className="text-accent-red" size={20} />
              <span>@Kyss_Photography</span>
            </div>
            <div className="flex items-center gap-4 text-white/80">
              <Mail className="text-accent-red" size={20} />
              <span>jreidmoney@gmail.com</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
