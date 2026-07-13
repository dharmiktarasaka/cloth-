import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Shield, Compass, Sparkles } from 'lucide-react';

export const Hero = () => {
  const { season } = useShop();
  
  // Parallax / tilt effect state
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Normalize values
    const tiltX = (y / (box.height / 2)) * 12; // tilt max 12deg
    const tiltY = -(x / (box.width / 2)) * 12;
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const getSeasonalHeroData = () => {
    switch (season) {
      case 'winter':
        return {
          title: 'Aura of the Frost',
          subtitle: 'Winter Luxe 2026',
          highlight: 'Magical, Cozy & Tailored',
          description: 'Experience winter in its most luxurious form. Indulge in cable-knit extrafine merino wool, premium goose-down parkas, and shearling leather boots engineered for peak comfort.',
          ctaText: 'Explore Winter Collection',
          imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=900&auto=format&fit=crop',
          modelAttire: ['Goose-down Parka', 'Merino Knitwear', 'Shearling Boots', 'Cashmere Beanie'],
          glowColor: 'bg-sky-500/10'
        };
      case 'summer':
        return {
          title: 'Solar Coastal Chic',
          subtitle: 'Summer Breeze 2026',
          highlight: 'Bright, Lightweight & Pure',
          description: 'Channel endless sunshine and seaside waves. Crafted from organic Italian flax linen and breezy silk-blend midi-dresses that let your skin breathe under solar heat.',
          ctaText: 'Discover Summer Styles',
          imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=900&auto=format&fit=crop',
          modelAttire: ['Linen Resort Shirt', 'Silk Midi Dress', 'Acetate Sunglasses', 'Cork Slides'],
          glowColor: 'bg-amber-500/10'
        };
      case 'monsoon':
        return {
          title: 'Cinematic Torrent',
          subtitle: 'Rainproof Tech 2026',
          highlight: 'Storm-ready, Dry & Breathable',
          description: 'Defy downpours without losing your edge. High-performance 3-layer laminated tech jackets, quick-drying tactical joggers, and vulcanized rubber tread boots designed to repulse storms.',
          ctaText: 'Shop Monsoon Collection',
          imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=900&auto=format&fit=crop',
          modelAttire: ['HydroShield Parka', 'Packable Anorak', 'Vulcanized Boots', 'Windproof Umbrella'],
          glowColor: 'bg-emerald-500/10'
        };
      default:
        return {};
    }
  };

  const data = getSeasonalHeroData();

  return (
    <div className="relative z-10 w-full min-h-[calc(100vh-80px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className={`absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none transition-all duration-1000 ${data.glowColor}`} />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left: Text Content Section */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6 md:space-y-8 order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={season}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="space-y-4"
            >
              {/* Premium Subtitle Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border-white/5 text-theme-primary text-xs font-bold font-display uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                {data.subtitle}
              </div>

              {/* Title Section */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight leading-[1.08] text-white">
                {data.title.split(' ').map((word, i) => (
                  <span key={i} className="block last:text-theme-primary last:transition-colors last:duration-1000">
                    {word}
                  </span>
                ))}
              </h1>

              {/* Highlight line */}
              <p className="text-lg font-bold font-display text-theme-accent">
                {data.highlight}
              </p>

              {/* Description */}
              <p className="text-base text-theme-text-muted leading-relaxed max-w-xl">
                {data.description}
              </p>

              {/* Bullet Features Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {data.modelAttire.map((attire, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-theme-primary" />
                    {attire}
                  </div>
                ))}
              </div>

              {/* CTA and Learn buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-6">
                <Link
                  to="/shop"
                  className="group relative flex items-center justify-center px-8 py-4 rounded-xl text-slate-950 bg-theme-primary hover:bg-theme-primary-hover font-bold font-display uppercase tracking-widest text-sm shadow-lg shadow-theme-glow transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {data.ctaText}
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </Link>
                
                <Link
                  to="/about"
                  className="px-8 py-4 rounded-xl glass border-white/10 hover:border-theme-primary/50 text-slate-200 hover:text-white font-bold font-display uppercase tracking-widest text-sm hover:scale-[1.02] transition-all"
                >
                  Brand History
                </Link>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Immersive Interactive Model Card */}
        <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={season}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -30 }}
              transition={{ duration: 0.7, ease: 'backOut' }}
              className="w-full max-w-md aspect-[3/4] relative pointer-events-auto cursor-pointer"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                perspective: 1000,
              }}
            >
              {/* Inner tilting card */}
              <motion.div
                className="w-full h-full rounded-3xl glass p-3 border-white/10 overflow-hidden shadow-2xl relative flex flex-col justify-end"
                style={{
                  transformStyle: 'preserve-3d',
                  rotateX: tilt.x,
                  rotateY: tilt.y,
                }}
                transition={{ type: 'tween', ease: 'easeOut', duration: 0.1 }}
              >
                {/* Immersive Image */}
                <div className="absolute inset-2 rounded-[22px] overflow-hidden">
                  <img
                    src={data.imageUrl}
                    alt={`${season} fashion model`}
                    className="w-full h-full object-cover brightness-95 contrast-105 group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                </div>

                {/* Micro floating info tags inside card */}
                <div className="relative z-10 p-6 space-y-2 pointer-events-none" style={{ transform: 'translateZ(30px)' }}>
                  <div className="flex gap-2">
                    <span className="text-[10px] bg-slate-900/80 backdrop-blur-md text-theme-primary px-2 py-0.5 rounded font-extrabold font-display uppercase tracking-widest border border-white/5 flex items-center gap-1">
                      <Shield className="w-3 h-3" />
                      100% Sustainable
                    </span>
                    <span className="text-[10px] bg-slate-900/80 backdrop-blur-md text-white px-2 py-0.5 rounded font-extrabold font-display uppercase tracking-widest border border-white/5 flex items-center gap-1">
                      <Compass className="w-3 h-3" />
                      Limited Release
                    </span>
                  </div>
                  <h3 className="text-2xl font-black font-display tracking-tight text-white drop-shadow">
                    VÉLOUR COUTURE
                  </h3>
                  <p className="text-xs text-slate-300 drop-shadow">
                    Curated collections designed to harmonize with nature's weather patterns.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
