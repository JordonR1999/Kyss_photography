import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const sportsPackages = [
  {
    name: 'Match Coverage',
    price: '€150',
    features: ['Full game coverage', '40+ edited digital shots', 'High-res action shots', '24h delivery'],
  },
  {
    name: 'Athlete Shoot',
    price: '€250',
    features: ['1.5 hour session', '20 premium portraits', 'Studio or on-location', 'Social media ready assets'],
    popular: true,
  },
];

const eventPackages = [
  {
    name: 'Basic Event',
    price: '€200',
    features: ['2 hours coverage', '50+ edited digital shots', 'Candid & atmosphere focus', 'Private online gallery'],
  },
  {
    name: 'Premium Event',
    price: '€450',
    features: ['4 hours coverage', '100+ edited digital shots', 'Priority editing (12h)', 'Full event story coverage'],
    popular: true,
  },
];

export default function Pricing() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-accent-red uppercase tracking-[0.4em] text-sm font-bold mb-4">Investment</p>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Simple Packages</h1>
          <p className="text-white/50 max-w-2xl mx-auto">Transparent pricing for premium quality. Custom packages always available upon request.</p>
        </div>

        <div className="space-y-24">
          {/* Sports */}
          <div>
            <h2 className="text-3xl font-serif mb-12 flex items-center gap-4">
              <span className="h-px w-12 bg-accent-red" /> Sports Photography
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {sportsPackages.map((pkg, i) => (
                <div key={i} className={`glass-card p-12 relative ${pkg.popular ? 'border-accent-red/50' : ''}`}>
                  {pkg.popular && (
                    <span className="absolute top-0 right-0 bg-accent-red text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1">Popular</span>
                  )}
                  <h3 className="text-2xl font-serif mb-2">{pkg.name}</h3>
                  <p className="text-4xl font-bold mb-8">{pkg.price}</p>
                  <ul className="space-y-4 mb-10">
                    {pkg.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-3 text-white/60 text-sm">
                        <Check size={16} className="text-accent-red" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className={`w-full text-center block py-4 text-xs font-bold uppercase tracking-widest transition-all ${
                      pkg.popular ? 'bg-accent-red text-white hover:bg-white hover:text-black' : 'border border-white/20 text-white hover:bg-white hover:text-black'
                    }`}
                  >
                    Book This Package
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Events */}
          <div>
            <h2 className="text-3xl font-serif mb-12 flex items-center gap-4">
              <span className="h-px w-12 bg-accent-red" /> Event Photography
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {eventPackages.map((pkg, i) => (
                <div key={i} className={`glass-card p-12 relative ${pkg.popular ? 'border-accent-red/50' : ''}`}>
                  {pkg.popular && (
                    <span className="absolute top-0 right-0 bg-accent-red text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1">Popular</span>
                  )}
                  <h3 className="text-2xl font-serif mb-2">{pkg.name}</h3>
                  <p className="text-4xl font-bold mb-8">{pkg.price}</p>
                  <ul className="space-y-4 mb-10">
                    {pkg.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-3 text-white/60 text-sm">
                        <Check size={16} className="text-accent-red" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className={`w-full text-center block py-4 text-xs font-bold uppercase tracking-widest transition-all ${
                      pkg.popular ? 'bg-accent-red text-white hover:bg-white hover:text-black' : 'border border-white/20 text-white hover:bg-white hover:text-black'
                    }`}
                  >
                    Book This Package
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24 text-center glass-card p-12 border-dashed border-white/20">
          <h3 className="text-2xl font-serif mb-4">Need something custom?</h3>
          <p className="text-white/50 mb-8">I offer tailored solutions for larger events, long-term team partnerships, and unique creative projects.</p>
          <Link to="/contact" className="text-accent-red font-bold uppercase tracking-widest hover:text-white transition-colors">Get a Custom Quote</Link>
        </div>
      </div>
    </div>
  );
}
