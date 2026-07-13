import React from 'react';
import { useShop } from '../context/ShopContext';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Sprout, Landmark } from 'lucide-react';

export const About = () => {
  const { season } = useShop();

  const getSeasonalStory = () => {
    switch (season) {
      case 'winter':
        return {
          title: 'Conquering the Cold, Sustainably',
          desc: 'Our Winter collections prioritize ethical warmth. We partner with responsible farms in Mongolia and New Zealand to source 100% trace-verified merino wool and cashmere. Every down coat uses RDS-certified goose-down, maintaining circularity and zero-waste patterns.',
          highlight: 'Zero-tolerance down ethics. Trace-verified high-pile fleece layers.'
        };
      case 'summer':
        return {
          title: 'Sourcing Sunshine and Organic Flax',
          desc: 'Our Summer collection features luxury organic linen woven in coastal Italy. Spun using clean-river water power, our flax crops require zero pesticides, saving thousands of liters of local water. Combined with lightweight silk, we provide premium breathable luxury.',
          highlight: 'Zero pesticide Italian flax. Eco-friendly organic dye processes.'
        };
      case 'monsoon':
        return {
          title: 'Defying Storms with Recycled Membranes',
          desc: 'Our Monsoon collection features next-generation PFC-free waterproof coatings. The core HydroShield membrane uses 100% post-consumer recycled plastic bottles compiled from coastal rivers. Lightweight, seam-sealed, and circular from birth.',
          highlight: 'TPU membranes made of Ocean-Bound plastics. Seam-seal recycling guarantees.'
        };
      default:
        return {};
    }
  };

  const story = getSeasonalStory();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20 relative z-10">
      
      {/* Intro */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-theme-primary font-bold block mb-1">
          Our Philosophy
        </span>
        <h1 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white leading-tight">
          Adaptive Fashion Harmonized With Nature
        </h1>
        <p className="text-base text-theme-text-muted leading-relaxed">
          At VÉLOUR, we reject the notion of fast fashion. We believe apparel should be designed as a living extension of our surrounding environments, changing gracefully alongside the seasons.
        </p>
      </section>

      {/* Philosophy Columns */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-extrabold font-display text-white">
            Concept: Seasonal Synergy
          </h2>
          <p className="text-sm text-theme-text-muted leading-relaxed">
            Every year, we launch three capsule wardrobes tuned explicitly to the temperature, humidity, and visual aesthetics of the active season:
          </p>
          <div className="space-y-4 pt-2">
            <div className="flex gap-4 items-start">
              <span className="text-xl">❄</span>
              <div>
                <h4 className="text-sm font-bold text-white uppercase font-display">Winter Edition</h4>
                <p className="text-xs text-theme-text-muted">Focused on high-performance thermal regulation and cocoon-like comfort.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-xl">☀</span>
              <div>
                <h4 className="text-sm font-bold text-white uppercase font-display">Summer Edition</h4>
                <p className="text-xs text-theme-text-muted">Featuring organic Italian flax linen and breezy, light-reflecting palettes.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-xl">🌧</span>
              <div>
                <h4 className="text-sm font-bold text-white uppercase font-display">Monsoon Edition</h4>
                <p className="text-xs text-theme-text-muted">Waterproof tech, seam-sealed zippers, and rapid-dry fabrics.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Large Decorative Stats Card */}
        <div className="glass rounded-3xl p-8 space-y-6 border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-theme-primary/5 rounded-full blur-2xl" />
          <h3 className="text-xl font-bold font-display text-white uppercase tracking-wider">
            Our Sustainability Audit
          </h3>
          <div className="grid grid-cols-2 gap-6 pt-2">
            <div className="space-y-1">
              <span className="text-3xl font-black text-theme-primary font-display block">100%</span>
              <span className="text-xs font-bold text-slate-300">Recycled composite wraps</span>
            </div>
            <div className="space-y-1">
              <span className="text-3xl font-black text-theme-primary font-display block">92%</span>
              <span className="text-xs font-bold text-slate-300">Organic or recycled yarns</span>
            </div>
            <div className="space-y-1">
              <span className="text-3xl font-black text-theme-primary font-display block">15+</span>
              <span className="text-xs font-bold text-slate-300">Artisan communities backed</span>
            </div>
            <div className="space-y-1">
              <span className="text-3xl font-black text-theme-primary font-display block">Net-0</span>
              <span className="text-xs font-bold text-slate-300">Carbon offset shipment</span>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Seasonal Showcase Section */}
      <section className="glass rounded-3xl p-8 md:p-12 border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
        {/* Dynamic theme accent border */}
        <div className="absolute inset-y-0 left-0 w-1.5 bg-theme-primary transition-all duration-1000" />
        
        <div className="lg:col-span-8 space-y-4">
          <span className="text-xs uppercase tracking-widest text-theme-primary font-bold block">
            Seasonal Integration
          </span>
          <h3 className="text-2xl md:text-3xl font-extrabold font-display text-white">
            {story.title}
          </h3>
          <p className="text-sm text-theme-text-muted leading-relaxed">
            {story.desc}
          </p>
          <p className="text-xs text-theme-primary font-bold">
            Key Specs: {story.highlight}
          </p>
        </div>

        <div className="lg:col-span-4 flex justify-center">
          <div className="w-full max-w-[200px] aspect-square rounded-full border border-white/10 flex items-center justify-center bg-white/5 relative group cursor-pointer hover:border-theme-primary transition-all">
            <span className="absolute inset-4 rounded-full border border-dashed border-white/5 group-hover:rotate-45 transition-transform duration-1000" />
            <div className="text-center space-y-2">
              <span className="text-4xl select-none block animate-bounce">
                {season === 'winter' ? '❄' : season === 'summer' ? '☀' : '🌧'}
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 font-display">
                {season} mode
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Sprout, title: 'Ethical Agriculture', desc: 'Every raw plant fiber originates from certified biodynamic crops that nourish the soil instead of stripping it.' },
          { icon: Shield, title: 'Extreme Performance', desc: 'Luxury should not compromise safety. Our outer jackets undergo rigorous laboratory testing against gales and sleet.' },
          { icon: Landmark, title: 'Artisanal Preservation', desc: 'We employ remote weaving and tanning guilds, preserving century-old handiwork while offering fair living wages.' }
        ].map((value, idx) => {
          const Icon = value.icon;
          return (
            <div key={idx} className="glass p-6 rounded-2xl space-y-3 hover:border-white/20 transition-all">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 w-fit text-theme-primary">
                <Icon className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold font-display text-white">{value.title}</h4>
              <p className="text-xs text-theme-text-muted leading-relaxed">{value.desc}</p>
            </div>
          );
        })}
      </section>

    </div>
  );
};
