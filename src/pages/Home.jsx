import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Hero } from '../components/Hero';
import { SeasonSelector } from '../components/SeasonSelector';
import { ProductCard } from '../components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Truck, RotateCcw, Gem, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export const Home = () => {
  const { activeProducts, season } = useShop();
  
  // Timer state for Flash Sale (simulated countdown)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 42, seconds: 19 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 }; // reset
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Split products for sections
  const featuredProducts = activeProducts.slice(0, 3);
  const bestSellers = activeProducts.slice(3, 5);
  const newArrivals = activeProducts.slice(1, 5);

  // Instagrid photos matching season
  const getInstaPhotos = () => {
    switch (season) {
      case 'winter':
        return [
          'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=300&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=300&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=300&auto=format&fit=crop'
        ];
      case 'summer':
        return [
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=300&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=300&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=300&auto=format&fit=crop'
        ];
      case 'monsoon':
        return [
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1508873699372-7aeab60b44ab?q=80&w=300&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=300&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1529429617329-84d1ec5d57c8?q=80&w=300&auto=format&fit=crop'
        ];
      default:
        return [];
    }
  };

  const getReviews = () => {
    switch (season) {
      case 'winter':
        return [
          { name: 'Victoria Sterling', quote: 'The Nordic Alpine Parka is a marvel! I took it on a trip to Iceland in sub-zero winds and was perfectly warm. Absolutely luxurious.', role: 'Elite Member', rating: 5 },
          { name: 'Julian Mercer', quote: 'The Cashmere Beanie feels lighter than air yet retains unbelievable heat. Velvet-like comfort.', role: 'Verified Buyer', rating: 5 }
        ];
      case 'summer':
        return [
          { name: 'Elena Rostova', quote: 'The Linen Resort Shirt has this effortless coastal elegance. Breathable, airy, and looks incredibly premium even in high heat.', role: 'Fashion Journalist', rating: 5 },
          { name: 'Markus Vance', quote: 'SorrentoSlides have become my daily staple. The cork footbed shapes right to my feet. Highly recommend.', role: 'Verified Buyer', rating: 4 }
        ];
      case 'monsoon':
        return [
          { name: 'Aria Takahashi', quote: 'Finally! A high-performance raincoat that actually looks haute couture. The HydroShield keeps me dry on torrential Tokyo commutes.', role: 'Creative Director', rating: 5 },
          { name: 'Liam Sterling', quote: 'The windproof carbon umbrella is virtually indestructible. Survived heavy crosswinds near the bay without bending.', role: 'Verified Buyer', rating: 5 }
        ];
      default:
        return [];
    }
  };

  return (
    <div className="space-y-12">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Seasonal Theme Selector */}
      <SeasonSelector />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* 3. Featured Seasonal Products */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-theme-primary font-bold block mb-1">
                Handpicked Favorites
              </span>
              <h2 className="text-3xl font-black font-display text-white">
                Featured {season.charAt(0).toUpperCase() + season.slice(1)} Pieces
              </h2>
            </div>
            <Link to="/shop" className="text-sm font-bold text-theme-primary hover:text-theme-primary-hover flex items-center gap-1 group font-display uppercase tracking-wider">
              Explore All Products
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="wait">
              {featuredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* 4. Trending Collection Banner */}
        <section className="relative rounded-3xl overflow-hidden glass border-white/10 p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
          {/* Decorative glowing background */}
          <div className="absolute inset-0 bg-gradient-to-r from-theme-primary/5 via-transparent to-transparent pointer-events-none" />
          
          <div className="space-y-4 md:w-1/2 relative z-10">
            <span className="text-xs uppercase tracking-widest text-theme-primary font-bold block">
              Trending Lookbook
            </span>
            <h2 className="text-4xl font-extrabold font-display text-white leading-tight">
              Synchronized with the Seasons
            </h2>
            <p className="text-sm text-theme-text-muted leading-relaxed">
              Discover curated apparel designed to shift dynamically in color, material texture, and technical attributes as the weather changes. Live seamlessly, dress adaptively.
            </p>
            <div className="pt-4">
              <Link to="/shop" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-theme-primary/50 text-slate-200 hover:text-white font-bold font-display text-xs uppercase tracking-widest transition-all">
                View lookbook articles
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          
          <div className="md:w-1/2 grid grid-cols-2 gap-4 relative z-10">
            <div className="space-y-4">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-900">
                <img src={getInstaPhotos()[0]} alt="trending-look-1" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-slate-900">
                <img src={getInstaPhotos()[1]} alt="trending-look-2" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="aspect-square rounded-2xl overflow-hidden bg-slate-900">
                <img src={getInstaPhotos()[2]} alt="trending-look-3" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-900">
                <img src={getInstaPhotos()[3]} alt="trending-look-4" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Best Sellers Section */}
        <section className="space-y-8">
          <div className="text-center">
            <span className="text-xs uppercase tracking-widest text-theme-primary font-bold block mb-1">
              Top Customer Rated
            </span>
            <h2 className="text-3xl font-black font-display text-white">
              The Season's Best Sellers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              {bestSellers.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* 6. Flash Sale & Offers banner */}
        <section className="rounded-3xl overflow-hidden relative p-8 md:p-12 border border-white/5 bg-gradient-to-br from-slate-950/80 via-slate-950/40 to-slate-900/60 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Border light accent */}
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-theme-primary/30 to-transparent" />
          
          <div className="space-y-4 flex-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5 animate-pulse" />
              Limited flash discount
            </div>
            <h3 className="text-3xl font-black font-display text-white">
              Seasonal Launch Offer
            </h3>
            <p className="text-sm text-theme-text-muted max-w-lg">
              Get an extra <span className="text-theme-primary font-black">20% off</span> your order. Use code <span className="font-mono text-white bg-white/5 px-2 py-0.5 rounded border border-white/10">SEASONAL20</span> during checkout.
            </p>
            {/* Timer countdown visual */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex flex-col items-center">
                <span className="text-2xl font-black font-display text-white">{timeLeft.hours.toString().padStart(2, '0')}</span>
                <span className="text-[9px] uppercase font-bold text-slate-500">hours</span>
              </div>
              <span className="text-slate-600 font-bold">:</span>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-black font-display text-white">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                <span className="text-[9px] uppercase font-bold text-slate-500">mins</span>
              </div>
              <span className="text-slate-600 font-bold">:</span>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-black font-display text-white">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                <span className="text-[9px] uppercase font-bold text-slate-500">secs</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 justify-center items-center md:items-end w-full md:w-auto">
            <Link to="/shop" className="w-full md:w-auto text-center px-8 py-3.5 rounded-xl bg-theme-primary hover:bg-theme-primary-hover text-slate-950 font-bold font-display uppercase tracking-widest text-xs shadow-lg shadow-theme-glow/10 active:scale-95 transition-all">
              Discover the discount
            </Link>
            <span className="text-[10px] text-slate-500 font-medium">Free express shipping on order values &gt; $150</span>
          </div>
        </section>

        {/* 7. New Arrivals */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-theme-primary font-bold block mb-1">
                Fresh Styles
              </span>
              <h2 className="text-3xl font-black font-display text-white">
                New Arrivals
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="wait">
              {newArrivals.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* 8. Category Grid */}
        <section className="space-y-8">
          <div className="text-center">
            <span className="text-xs uppercase tracking-widest text-theme-primary font-bold block mb-1">
              Shop by Segment
            </span>
            <h2 className="text-3xl font-black font-display text-white">
              Browse Categories
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {['Outerwear', 'Tops', 'Bottoms', 'Accessories', 'Footwear'].map((cat) => (
              <Link
                key={cat}
                to={`/shop?category=${cat.toLowerCase()}`}
                className="glass rounded-2xl py-6 px-4 text-center cursor-pointer hover:border-theme-primary/50 transition-all font-display font-black text-sm uppercase tracking-wider text-slate-200 hover:text-white"
              >
                {cat}
              </Link>
            ))}
          </div>
        </section>

        {/* 9. Why Shop With Us */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Gem, title: 'Eco-Luxury Fabrics', desc: 'Crafted with premium organic yarn, certified RDS down, and biodegradable fibers.' },
            { icon: ShieldCheck, title: 'Weather Responsive', desc: 'Garments engineered explicitly for cold frost, intense heat, or wet rains.' },
            { icon: Truck, title: 'Global Express Ship', desc: 'Dispatched in recycled composite sleeves. Free shipping over $150.' },
            { icon: RotateCcw, title: 'Hassle-Free Returns', desc: 'Request a home pick-up within 30 days. Full refund with zero paperwork.' }
          ].map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="glass rounded-2xl p-6 space-y-3 hover:bg-white/5 transition-all">
                <div className="p-3 bg-theme-primary/10 text-theme-primary rounded-xl w-fit">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold font-display text-white">{feat.title}</h4>
                <p className="text-xs text-theme-text-muted leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </section>

        {/* 10. Customer Reviews */}
        <section className="space-y-8">
          <div className="text-center">
            <span className="text-xs uppercase tracking-widest text-theme-primary font-bold block mb-1">
              Client Testimonials
            </span>
            <h2 className="text-3xl font-black font-display text-white">
              Voted 5 Stars Worldwide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              {getReviews().map((rev, idx) => (
                <motion.div
                  key={`${season}-rev-${idx}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass p-6 rounded-2xl space-y-4 flex flex-col justify-between"
                >
                  <p className="text-sm italic text-slate-300 leading-relaxed">
                    “{rev.quote}”
                  </p>
                  <div className="flex items-center justify-between border-t border-white/5 pt-4">
                    <div>
                      <h5 className="text-sm font-bold text-white font-display">{rev.name}</h5>
                      <span className="text-[10px] text-slate-400">{rev.role}</span>
                    </div>
                    <div className="flex text-amber-400 gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <span key={i} className="text-xs">★</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* 11. Instagram Gallery */}
        <section className="space-y-8">
          <div className="text-center">
            <span className="text-xs uppercase tracking-widest text-theme-primary font-bold block mb-1">
              Social Lookbook
            </span>
            <h2 className="text-3xl font-black font-display text-white">
              Share Your Style #VelourSymphony
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {getInstaPhotos().map((imgUrl, idx) => (
              <div key={idx} className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer border border-white/5">
                <img src={imgUrl} alt="insta photo" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-xs opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                  <div className="text-center text-white space-y-1">
                    <InstagramIcon className="w-6 h-6 mx-auto" />
                    <span className="text-xs font-bold font-display">View Post</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};
