import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Contact = () => {
  const { season } = useShop();

  // Form states
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'general', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Trigger micro-confetti on contact submit
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#A5F3FC', '#FDE047', '#34D399']
    });

    setSubmitted(true);
    setFormData({ name: '', email: '', subject: 'general', message: '' });
  };

  const getSeasonalShowroom = () => {
    switch (season) {
      case 'winter':
        return { city: 'Aspen Lodge Showroom', street: '420 Ice Crystal Ridge, CO', phone: '+1 (303) 441-9820' };
      case 'summer':
        return { city: 'Malibu Coastal Studio', street: '108 Sunny Palms Blvd, CA', phone: '+1 (310) 902-8812' };
      case 'monsoon':
        return { city: 'Seattle Rain Atelier', street: '88 Hydro Crest Way, WA', phone: '+1 (206) 554-1192' };
      default:
        return {};
    }
  };

  const showroom = getSeasonalShowroom();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 relative z-10">
      
      {/* Intro */}
      <section className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-theme-primary font-bold block mb-1">
          Connect With Us
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight font-display text-white">
          Contact Our Concierge
        </h1>
        <p className="text-sm text-theme-text-muted leading-relaxed">
          Have inquiries regarding custom tailoring sizing, return pick-ups, or designer collaboration proposals? Write to us, and our client specialists will respond within 24 hours.
        </p>
      </section>

      {/* Main Grid: Form + Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Form Column */}
        <div className="lg:col-span-7 glass rounded-3xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="contact-form"
                onSubmit={handleSubmit}
                className="space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-slate-400 font-display">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Jean Vélour"
                      className="w-full bg-white/5 border border-white/10 text-xs px-3 py-2.5 rounded-xl outline-none focus:border-theme-primary text-white placeholder-slate-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-slate-400 font-display">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. jean@velour.com"
                      className="w-full bg-white/5 border border-white/10 text-xs px-3 py-2.5 rounded-xl outline-none focus:border-theme-primary text-white placeholder-slate-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-slate-400 font-display">Inquiry Type</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 text-xs px-3 py-2.5 rounded-xl outline-none focus:border-theme-primary text-slate-300 cursor-pointer"
                  >
                    <option value="general" className="bg-slate-900 text-white">General Inquiry</option>
                    <option value="returns" className="bg-slate-900 text-white">Returns & Exchanges</option>
                    <option value="custom" className="bg-slate-900 text-white">Custom Atelier Tailoring</option>
                    <option value="pr" className="bg-slate-900 text-white">PR & Press</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-slate-400 font-display">Message Content</label>
                  <textarea
                    required
                    rows="5"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write details of your inquiry here..."
                    className="w-full bg-white/5 border border-white/10 text-xs px-3 py-2.5 rounded-xl outline-none focus:border-theme-primary text-white placeholder-slate-500 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-theme-primary hover:bg-theme-primary-hover text-slate-950 font-bold font-display uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-lg shadow-theme-glow/10 active:scale-95 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    Transmit message
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success-box"
                className="text-center space-y-4 py-8"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="mx-auto p-4 rounded-full bg-theme-primary/10 text-theme-primary w-fit border border-theme-primary/20">
                  <CheckCircle className="w-10 h-10 animate-bounce" />
                </div>
                <h3 className="text-xl font-bold font-display text-white">Message Transmitted!</h3>
                <p className="text-xs text-theme-text-muted max-w-sm mx-auto leading-relaxed">
                  Your details have been registered. A boutique advisor from our client services division will contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-theme-primary/50 text-xs font-bold font-display uppercase tracking-widest transition-all"
                >
                  Write another note
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Info Column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          
          {/* Showroom card */}
          <div className="glass rounded-3xl p-6 flex flex-col justify-between flex-1 border-white/10 relative overflow-hidden">
            {/* Dynamic theme accent border */}
            <div className="absolute inset-x-0 bottom-0 h-1.5 bg-theme-primary transition-all duration-1000" />
            
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-theme-primary font-bold block">
                Seasonal Showroom
              </span>
              <h3 className="text-lg font-bold font-display text-white uppercase">
                {showroom.city}
              </h3>
              <div className="space-y-3 text-xs text-theme-text-muted">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-theme-primary" />
                  {showroom.street}
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-theme-primary" />
                  {showroom.phone}
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-theme-primary" />
                  concierge@velour.com
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 flex gap-2 items-center text-[10px] uppercase font-bold text-slate-400 font-display">
              <Clock className="w-4 h-4 text-theme-primary" />
              Hours: Mon - Sat • 9am - 8pm EST
            </div>
          </div>

          {/* Map mock details */}
          <div className="glass rounded-3xl p-3 border-white/10 h-44 overflow-hidden relative">
            <div className="absolute inset-0 bg-slate-900 flex items-center justify-center opacity-60">
              <div className="text-center text-xs space-y-1.5">
                <span className="font-extrabold uppercase font-display text-slate-300">Showroom Map Interface</span>
                <span className="block text-[10px] text-slate-500">Latitude coordinate: 40.7128° N, Longitude: 74.0060° W</span>
              </div>
            </div>
            {/* SVG simulated grid map design */}
            <svg className="w-full h-full stroke-white/5 stroke-[0.5]" viewBox="0 0 100 100">
              <line x1="0" y1="20" x2="100" y2="20" />
              <line x1="0" y1="40" x2="100" y2="40" />
              <line x1="0" y1="60" x2="100" y2="60" />
              <line x1="0" y1="80" x2="100" y2="80" />
              <line x1="20" y1="0" x2="20" y2="100" />
              <line x1="40" y1="0" x2="40" y2="100" />
              <line x1="60" y1="0" x2="60" y2="100" />
              <line x1="80" y1="0" x2="80" y2="100" />
              <circle cx="50" cy="50" r="4" fill="var(--theme-primary)" className="animate-ping" />
              <circle cx="50" cy="50" r="2" fill="var(--theme-primary)" />
            </svg>
          </div>

        </div>

      </div>

    </div>
  );
};
