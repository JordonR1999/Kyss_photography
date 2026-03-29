import { motion } from 'motion/react';
import { Instagram, Send, MessageCircle } from 'lucide-react';
import { useState, FormEvent } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            <div>
              <p className="text-accent-red uppercase tracking-[0.4em] text-sm font-bold mb-4">Get in Touch</p>
              <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8">Let's Work Together</h1>
              <p className="text-white/60 text-lg leading-relaxed max-w-md">
                Ready to capture your next big moment? Fill out the form or reach out directly via Instagram or WhatsApp.
              </p>
            </div>

            <div className="space-y-8">
              <a href="#" className="flex items-center gap-6 group">
                <div className="bg-white/5 p-5 group-hover:bg-accent-red transition-colors">
                  <Instagram size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 font-bold">Follow Me</p>
                  <p className="text-xl font-serif">@Kyss_Photography</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-6 group">
                <div className="bg-white/5 p-5 group-hover:bg-accent-red transition-colors">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 font-bold">WhatsApp</p>
                  <p className="text-xl font-serif">+353 8X XXX XXXX</p>
                </div>
              </a>
            </div>

            <div className="bg-accent-red/10 border border-accent-red/20 p-8">
              <p className="text-accent-red font-bold uppercase tracking-widest text-xs mb-2">Availability</p>
              <p className="text-white text-sm">Currently taking bookings for April & May 2026. Weekends filling up fast.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-10 md:p-16"
          >
            {submitted ? (
              <div className="text-center py-20 space-y-6">
                <div className="bg-accent-red w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Send size={24} />
                </div>
                <h2 className="text-3xl font-serif">Message Sent!</h2>
                <p className="text-white/50">I'll get back to you within 24 hours. Let's create something great.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-accent-red font-bold uppercase tracking-widest text-xs pt-4"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Full Name</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-accent-red transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Instagram Handle</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-accent-red transition-colors"
                    placeholder="@yourhandle"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Type of Shoot</label>
                  <select
                    required
                    className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-accent-red transition-colors appearance-none"
                  >
                    <option className="bg-black" value="">Select Service</option>
                    <option className="bg-black" value="sports">Sports Photography</option>
                    <option className="bg-black" value="events">Event Photography</option>
                    <option className="bg-black" value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Preferred Date</label>
                  <input
                    required
                    type="date"
                    className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-accent-red transition-colors invert"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-white text-black py-5 font-bold uppercase tracking-widest hover:bg-accent-red hover:text-white transition-all"
                >
                  Send Booking Request
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
