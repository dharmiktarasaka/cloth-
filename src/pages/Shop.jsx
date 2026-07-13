import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, SlidersHorizontal, Search } from 'lucide-react';

export const Shop = () => {
  const { season, changeSeason } = useShop();
  const location = useLocation();

  // Search parameters parsing
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'all';
  const initialFilter = queryParams.get('filter') || 'all';

  // Filters State
  const [selectedSeason, setSelectedSeason] = useState(season);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Keep selected season state in sync with context
  useEffect(() => {
    setSelectedSeason(season);
  }, [season]);

  // Sync route query change
  useEffect(() => {
    if (initialCategory !== 'all') {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const categories = ['all', 'outerwear', 'tops', 'bottoms', 'accessories', 'footwear'];

  // Apply filters
  let filteredProducts = products.filter((p) => {
    const matchSeason = p.season === selectedSeason;
    const matchCategory = selectedCategory === 'all' || p.category.toLowerCase() === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        p.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // special flags
    let matchSpecial = true;
    if (initialFilter === 'offers') {
      // Simulate discount offers on specific items
      matchSpecial = p.price > 100;
    } else if (initialFilter === 'collections') {
      matchSpecial = p.rating >= 4.8;
    }

    return matchSeason && matchCategory && matchSearch && matchSpecial;
  });

  // Sorting
  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  const handleSeasonChange = (s) => {
    setSelectedSeason(s);
    changeSeason(s); // Sync globally
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 relative z-10">
      
      {/* Header */}
      <div>
        <span className="text-xs uppercase tracking-widest text-theme-primary font-bold block mb-1">
          Catalog
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight font-display text-white">
          Explore Boutique Items
        </h1>
      </div>

      {/* Grid: Filters (Left) + Grid (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Left Column: Filters Panel */}
        <div className="space-y-6 lg:sticky lg:top-24">
          <div className="glass rounded-2xl p-6 space-y-6">
            <div className="flex items-center gap-2 border-b border-white/5 pb-4">
              <SlidersHorizontal className="w-5 h-5 text-theme-primary" />
              <h3 className="text-base font-extrabold font-display uppercase tracking-wider text-white">
                Filter Controls
              </h3>
            </div>

            {/* Search Input */}
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold text-slate-400 font-display block">
                Search item
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-xs px-3 py-2.5 pl-8 rounded-xl outline-none focus:border-theme-primary text-white placeholder-slate-400"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>

            {/* Season Selector */}
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold text-slate-400 font-display block">
                Boutique Season
              </label>
              <div className="flex flex-col gap-2">
                {['winter', 'summer', 'monsoon'].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSeasonChange(s)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold font-display uppercase text-left border flex items-center justify-between transition-all ${
                      selectedSeason === s
                        ? 'bg-theme-primary/10 border-theme-primary text-theme-primary font-black shadow-sm'
                        : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <span>{s} collection</span>
                    <span>
                      {s === 'winter' ? '❄' : s === 'summer' ? '☀' : '🌧'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Category Selector */}
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold text-slate-400 font-display block">
                Segments
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-xs px-3 py-1.5 rounded-lg border font-bold capitalize transition-all ${
                      selectedCategory === cat
                        ? 'border-theme-primary bg-theme-primary/10 text-theme-primary'
                        : 'border-white/5 bg-white/5 text-slate-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort controls */}
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold text-slate-400 font-display block">
                Sorting
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-xs px-3 py-2.5 rounded-xl outline-none focus:border-theme-primary text-slate-200 cursor-pointer"
              >
                <option value="featured" className="bg-slate-900 text-white">Featured</option>
                <option value="price-low" className="bg-slate-900 text-white">Price: Low to High</option>
                <option value="price-high" className="bg-slate-900 text-white">Price: High to Low</option>
                <option value="rating" className="bg-slate-900 text-white">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Column: Products Grid */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400 bg-white/5 p-4 rounded-xl border border-white/5">
            <span>Showing <span className="text-white font-bold">{filteredProducts.length}</span> objects matching filters</span>
            <span className="capitalize text-theme-primary font-bold">{selectedSeason} edition active</span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="glass rounded-2xl p-16 text-center space-y-4">
              <h3 className="text-lg font-bold text-white">No items found</h3>
              <p className="text-sm text-theme-text-muted max-w-sm mx-auto">
                No items matching your search query or segment filters. Try resetting the filters.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                  setSortBy('featured');
                }}
                className="px-6 py-2.5 rounded-xl bg-theme-primary text-slate-950 font-bold text-xs uppercase tracking-widest font-display hover:bg-theme-primary-hover"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
