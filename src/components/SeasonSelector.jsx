import React from 'react';
import { useShop } from '../context/ShopContext';
import { motion } from 'framer-motion';
import { Snowflake, Sun, CloudRain } from 'lucide-react';

export const SeasonSelector = () => {
  const { season, changeSeason } = useShop();

  const seasonsList = [
    {
      id: 'winter',
      label: 'Winter Collection',
      emoji: '❄',
      icon: Snowflake,
      color: 'from-sky-400 to-indigo-500',
      activeColor: 'text-sky-400',
      glow: 'shadow-sky-500/30',
      bgGlow: 'bg-sky-500/10',
      description: 'Cozy, Magical & Luxurious'
    },
    {
      id: 'summer',
      label: 'Summer Collection',
      emoji: '☀',
      icon: Sun,
      color: 'from-amber-400 to-orange-500',
      activeColor: 'text-amber-400',
      glow: 'shadow-orange-500/30',
      bgGlow: 'bg-amber-500/10',
      description: 'Bright, Energetic & Breezy'
    },
    {
      id: 'monsoon',
      label: 'Monsoon Collection',
      emoji: '🌧',
      icon: CloudRain,
      color: 'from-emerald-400 to-teal-500',
      activeColor: 'text-emerald-400',
      glow: 'shadow-emerald-500/30',
      bgGlow: 'bg-emerald-500/10',
      description: 'Rainy, Refreshing & Cinematic'
    }
  ];

  return (
    <div className="relative z-20 max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <motion.p 
          className="text-xs uppercase tracking-widest text-theme-primary font-bold mb-1 font-display"
          key={season}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Curated Environments
        </motion.p>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">
          Choose Your Season
        </h2>
      </div>

      {/* Grid of Season Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {seasonsList.map((item) => {
          const Icon = item.icon;
          const isActive = season === item.id;

          return (
            <motion.div
              key={item.id}
              onClick={() => changeSeason(item.id)}
              className={`glass cursor-pointer rounded-2xl p-6 relative overflow-hidden transition-all duration-500 group flex flex-col justify-between h-40 ${
                isActive 
                  ? `border-theme-primary ring-2 ring-theme-primary/30 shadow-lg ${item.glow} ${item.bgGlow}` 
                  : 'hover:border-white/20 hover:bg-white/5'
              }`}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Highlight background blob on hover or active */}
              <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-white/5 blur-xl group-hover:scale-150 transition-transform duration-500" />
              
              {/* Corner Accent for Active */}
              {isActive && (
                <motion.div 
                  layoutId="activeSeasonOutline"
                  className="absolute inset-0 border-2 border-theme-primary rounded-2xl pointer-events-none"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}

              <div className="flex items-start justify-between">
                <div className={`p-3 rounded-xl bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors ${
                  isActive ? item.activeColor : 'text-slate-400'
                }`}>
                  <Icon className="w-6 h-6 animate-pulse" />
                </div>
                <span className="text-3xl select-none">{item.emoji}</span>
              </div>

              <div>
                <h3 className="text-lg font-bold font-display flex items-center gap-2">
                  {item.label}
                </h3>
                <p className="text-xs text-theme-text-muted mt-1">
                  {item.description}
                </p>
              </div>

              {/* Selection Indicator dot */}
              <div className="absolute bottom-4 right-4">
                {isActive ? (
                  <motion.div 
                    layoutId="activeDot"
                    className="w-2.5 h-2.5 rounded-full bg-theme-primary"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                ) : (
                  <div className="w-2.5 h-2.5 rounded-full bg-white/10 group-hover:bg-white/30 transition-colors" />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
