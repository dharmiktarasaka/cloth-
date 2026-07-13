import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Search, User, Menu, X, Snowflake, Sun, CloudRain } from 'lucide-react';

export const Navbar = () => {
  const { season, changeSeason, cart, wishlist, setCartOpen, setWishlistOpen } = useShop();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalWishlistItems = wishlist.length;

  const seasonalLogoIcon = () => {
    switch (season) {
      case 'winter':
        return <Snowflake className="w-6 h-6 text-sky-400 animate-spin" style={{ animationDuration: '10s' }} />;
      case 'summer':
        return <Sun className="w-6 h-6 text-amber-400 animate-pulse" />;
      case 'monsoon':
        return <CloudRain className="w-6 h-6 text-emerald-400" />;
      default:
        return null;
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Collections', path: '/shop?filter=collections' },
    { name: 'Offers', path: '/shop?filter=offers' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleSeasonClick = (seasonId) => {
    changeSeason(seasonId);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 w-full glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                {seasonalLogoIcon()}
              </div>
              <span className="text-2xl font-extrabold tracking-widest font-display text-white">
                VÉLOUR<span className="text-theme-primary transition-colors duration-1000">.</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-semibold tracking-wider font-display uppercase hover:text-theme-primary transition-colors duration-300 relative py-2 ${
                    isActive ? 'text-theme-primary' : 'text-slate-300'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-theme-primary"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}

            {/* Quick Season Shortcuts in Nav */}
            <div className="h-6 w-px bg-white/10" />
            <div className="flex items-center gap-2 bg-black/20 p-1 rounded-full border border-white/5">
              {['winter', 'summer', 'monsoon'].map((s) => (
                <button
                  key={s}
                  onClick={() => changeSeason(s)}
                  className={`px-3 py-1 rounded-full text-xs font-bold font-display uppercase transition-all ${
                    season === s
                      ? 'bg-theme-primary text-slate-900 shadow'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {s === 'winter' ? '❄' : s === 'summer' ? '☀' : '🌧'}
                </button>
              ))}
            </div>
          </div>

          {/* Utility Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search toggler */}
            <div className="relative flex items-center">
              <AnimatePresence>
                {searchOpen && (
                  <motion.input
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 180, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    type="text"
                    placeholder="Search premium apparel..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-white/5 border border-white/10 text-xs px-3 py-1.5 rounded-full mr-2 outline-none focus:border-theme-primary focus:ring-1 focus:ring-theme-primary/30 transition-all text-white placeholder-slate-400"
                  />
                )}
              </AnimatePresence>
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-theme-primary/50 text-slate-300 hover:text-white hover:scale-105 transition-all duration-300"
                title="Search Products"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => setWishlistOpen(true)}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-theme-primary/50 text-slate-300 hover:text-white hover:scale-105 transition-all duration-300 relative"
              title="Wishlist"
            >
              <Heart className="w-4 h-4" />
              {totalWishlistItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-theme-primary text-slate-900 text-[10px] font-extrabold flex items-center justify-center rounded-full shadow border border-slate-900 animate-bounce">
                  {totalWishlistItems}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-theme-primary/50 text-slate-300 hover:text-white hover:scale-105 transition-all duration-300 relative"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-theme-primary text-slate-900 text-[10px] font-extrabold flex items-center justify-center rounded-full shadow border border-slate-900">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* User Profile */}
            <button
              className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-theme-primary/50 text-slate-300 hover:text-white hover:scale-105 transition-all duration-300"
              title="User Account"
            >
              <User className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex md:hidden items-center gap-2">
            {/* Wishlist Mobile shortcut */}
            <button
              onClick={() => setWishlistOpen(true)}
              className="p-2 relative text-slate-300 hover:text-white"
            >
              <Heart className="w-5 h-5" />
              {totalWishlistItems > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-theme-primary text-slate-900 text-[9px] font-bold flex items-center justify-center rounded-full">
                  {totalWishlistItems}
                </span>
              )}
            </button>

            {/* Cart Mobile shortcut */}
            <button
              onClick={() => setCartOpen(true)}
              className="p-2 relative text-slate-300 hover:text-white"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartItems > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-theme-primary text-slate-900 text-[9px] font-bold flex items-center justify-center rounded-full">
                  {totalCartItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:scale-105 transition-all"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden glass border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-base font-bold text-slate-200 hover:text-theme-primary hover:bg-white/5 transition-colors font-display uppercase tracking-widest"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-white/10 my-4" />

              {/* Seasons Selector in Mobile Menu */}
              <div className="px-3">
                <span className="text-xs uppercase font-bold text-slate-400 tracking-wider font-display block mb-3">
                  Switch Shop Season
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {['winter', 'summer', 'monsoon'].map((s) => (
                    <button
                      key={s}
                      onClick={() => handleSeasonClick(s)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold font-display uppercase flex flex-col items-center justify-center border gap-1 transition-all ${
                        season === s
                          ? 'bg-theme-primary text-slate-900 border-theme-primary font-black shadow-md shadow-theme-glow'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span>
                        {s === 'winter' ? '❄' : s === 'summer' ? '☀' : '🌧'}
                      </span>
                      <span className="text-[10px] lowercase capitalize">{s}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
