import React from 'react';
import { useShop } from '../context/ShopContext';
import { Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
  </svg>
);

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

export const Footer = () => {
  const { season } = useShop();

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you! You have subscribed to our seasonal lookbook notifications.');
  };

  return (
    <footer className="relative z-10 glass border-t border-white/5 pt-16 pb-8 transition-all duration-1000 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-white/5">
          
          {/* Logo Column */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-2xl font-extrabold tracking-widest font-display text-white">
              VÉLOUR<span className="text-theme-primary transition-colors duration-1000">.</span>
            </span>
            <p className="text-sm text-theme-text-muted max-w-sm leading-relaxed">
              An immersive seasonal boutique curating luxurious and sustainable weather-responsive apparel. Crafted with nature's rhythm in mind.
            </p>
            <div className="flex space-x-4 text-slate-400">
              <a href="#" className="hover:text-theme-primary transition-colors"><InstagramIcon className="w-5 h-5" /></a>
              <a href="#" className="hover:text-theme-primary transition-colors"><TwitterIcon className="w-5 h-5" /></a>
              <a href="#" className="hover:text-theme-primary transition-colors"><FacebookIcon className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold font-display uppercase tracking-widest text-white">
              Boutique
            </h4>
            <ul className="space-y-2 text-sm text-theme-text-muted">
              <li>
                <Link to="/shop" className="hover:text-theme-primary transition-colors">All Collections</Link>
              </li>
              <li>
                <Link to="/shop?season=winter" className="hover:text-theme-primary transition-colors">Winter Edition ❄</Link>
              </li>
              <li>
                <Link to="/shop?season=summer" className="hover:text-theme-primary transition-colors">Summer Edition ☀</Link>
              </li>
              <li>
                <Link to="/shop?season=monsoon" className="hover:text-theme-primary transition-colors">Monsoon Edition 🌧</Link>
              </li>
            </ul>
          </div>

          {/* Info Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold font-display uppercase tracking-widest text-white">
              Assistance
            </h4>
            <ul className="space-y-2 text-sm text-theme-text-muted">
              <li><a href="#" className="hover:text-theme-primary transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-theme-primary transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-theme-primary transition-colors">Sustainability Code</a></li>
              <li><Link to="/contact" className="hover:text-theme-primary transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold font-display uppercase tracking-widest text-white">
              Vélour Club
            </h4>
            <p className="text-xs text-theme-text-muted leading-relaxed">
              Subscribe to unlock 15% off your next purchase and get notified when the boutique transitions seasons.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  className="w-full bg-white/5 border border-white/10 text-xs px-3 py-2.5 pl-8 rounded-xl outline-none focus:border-theme-primary text-white placeholder-slate-400"
                />
                <Mail className="w-4.5 h-4.5 text-slate-400 absolute left-2.5 top-1/2 transform -translate-y-1/2" />
              </div>
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-theme-primary text-slate-950 hover:bg-theme-primary-hover transition-colors"
                title="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Vélour Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
