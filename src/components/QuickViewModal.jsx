import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Heart, ShoppingBag, ArrowRight } from 'lucide-react';

export const QuickViewModal = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isInWishlist } = useShop();
  
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Reset local states when active product changes
  useEffect(() => {
    if (quickViewProduct) {
      setSelectedColor(quickViewProduct.colors[0]);
      setSelectedSize(quickViewProduct.sizes[0]);
      setActiveImageIdx(0);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const isFavorite = isInWishlist(quickViewProduct.id);

  const handleAddToCart = () => {
    addToCart(quickViewProduct, selectedSize, selectedColor);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop glass */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 260 }}
          className="glass relative w-full max-w-4xl rounded-3xl p-6 sm:p-8 overflow-hidden shadow-2xl z-10 grid grid-cols-1 md:grid-cols-2 gap-8 max-h-[90vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 hover:border-theme-primary/50 text-slate-300 hover:text-white transition-all z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-slate-900/60 relative">
              <img
                src={quickViewProduct.images[activeImageIdx]}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-theme-primary text-slate-950">
                {quickViewProduct.category}
              </span>
            </div>
            
            {/* Gallery Thumbnails */}
            {quickViewProduct.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {quickViewProduct.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`aspect-square rounded-lg overflow-hidden border transition-all ${
                      activeImageIdx === idx ? 'border-theme-primary ring-1 ring-theme-primary' : 'border-white/5 hover:border-white/20'
                    }`}
                  >
                    <img src={imgUrl} alt="gallery thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Detailed Product Specs */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-theme-primary font-bold">
                Limited Edition {quickViewProduct.season} Series
              </span>
              
              <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
                {quickViewProduct.name}
              </h2>

              <div className="flex items-center gap-2 text-sm text-slate-400">
                <div className="flex text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="font-bold text-slate-200">{quickViewProduct.rating}</span>
                <span>•</span>
                <span>{quickViewProduct.reviewsCount} customer reviews</span>
              </div>

              <div className="text-3xl font-black font-display text-theme-primary">
                ${quickViewProduct.price}
              </div>

              <p className="text-sm text-theme-text-muted leading-relaxed">
                {quickViewProduct.description}
              </p>

              {/* Color variant bubble selectors */}
              {selectedColor && (
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300 font-display">
                    Selected Color: <span className="text-theme-primary">{selectedColor.name}</span>
                  </span>
                  <div className="flex items-center gap-3">
                    {quickViewProduct.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center ${
                          selectedColor.name === color.name
                            ? 'border-theme-primary scale-110'
                            : 'border-transparent hover:scale-105'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full" style={{ backgroundColor: color.hex }} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size selection */}
              {selectedSize && (
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300 font-display">
                    Selected Size: <span className="text-theme-primary">{selectedSize}</span>
                  </span>
                  <div className="flex items-center gap-2">
                    {quickViewProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`text-xs px-3.5 py-2 rounded-lg border font-bold font-display transition-all ${
                          selectedSize === sz
                            ? 'border-theme-primary bg-theme-primary/10 text-theme-primary'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:text-white hover:border-white/30'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Features list */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300 font-display">
                  Premium Features
                </span>
                <ul className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                  {quickViewProduct.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-theme-primary" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="flex gap-4 pt-6 border-t border-white/5">
              <button
                onClick={handleAddToCart}
                className="flex-grow py-4 px-6 rounded-xl bg-theme-primary hover:bg-theme-primary-hover text-slate-950 font-bold font-display uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-lg shadow-theme-glow/10 active:scale-95 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(quickViewProduct)}
                className={`py-4 px-4 rounded-xl border font-bold text-xs transition-all active:scale-95 ${
                  isFavorite
                    ? 'border-red-500 bg-red-500/10 text-red-400'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:text-white hover:border-white/30'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
