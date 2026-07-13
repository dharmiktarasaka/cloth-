import React from 'react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Eye, Trash2 } from 'lucide-react';

export const WishlistDrawer = () => {
  const { wishlistOpen, setWishlistOpen, wishlist, toggleWishlist, addToCart, setQuickViewProduct } = useShop();

  if (!wishlistOpen) return null;

  const handleMoveToCart = (item) => {
    // Adds with first size and first color variants by default
    addToCart(item, item.sizes[0], item.colors[0]);
    toggleWishlist(item); // removes from wishlist
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setWishlistOpen(false)}
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        />

        {/* Panel Container */}
        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md glass border-l border-white/10 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h2 className="text-xl font-extrabold tracking-wider font-display text-white uppercase flex items-center gap-2">
                <Heart className="w-5 h-5 text-theme-primary fill-current" />
                Wishlist
              </h2>
              <button
                onClick={() => setWishlistOpen(false)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Wishlist Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlist.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="p-4 rounded-full bg-white/5 border border-white/10 text-slate-500">
                    <Heart className="w-12 h-12" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Your wishlist is empty</h3>
                    <p className="text-sm text-theme-text-muted mt-1 max-w-[250px]">
                      Collect the outfits you love here and add them to your cart later.
                    </p>
                  </div>
                  <button
                    onClick={() => setWishlistOpen(false)}
                    className="px-6 py-2.5 rounded-xl bg-theme-primary text-slate-950 font-bold text-xs uppercase tracking-widest font-display hover:bg-theme-primary-hover transition-colors"
                  >
                    Explore Collections
                  </button>
                </div>
              ) : (
                wishlist.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-white/5 border border-white/5 flex gap-4 items-center relative group"
                  >
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-16 h-20 object-cover rounded-lg bg-slate-900"
                    />

                    <div className="flex-1 min-w-0 space-y-1">
                      <span className="text-[9px] uppercase tracking-wider text-theme-primary font-bold">
                        {item.season} Collection
                      </span>
                      <h4 className="text-sm font-bold text-white line-clamp-1">
                        {item.name}
                      </h4>
                      <p className="text-sm font-black font-display text-slate-200">
                        ${item.price}
                      </p>

                      {/* CTA Options */}
                      <div className="flex items-center gap-2 pt-2">
                        {/* Move to bag */}
                        <button
                          onClick={() => handleMoveToCart(item)}
                          className="py-1.5 px-3 rounded-lg bg-theme-primary hover:bg-theme-primary-hover text-slate-950 font-bold text-[10px] uppercase font-display flex items-center gap-1 transition-all"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          Bag
                        </button>
                        {/* Quick View details */}
                        <button
                          onClick={() => {
                            setQuickViewProduct(item);
                            setWishlistOpen(false);
                          }}
                          className="py-1.5 px-3 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white text-[10px] font-bold uppercase font-display flex items-center gap-1 transition-all"
                        >
                          <Eye className="w-3 h-3" />
                          Inspect
                        </button>
                      </div>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => toggleWishlist(item)}
                      className="absolute top-2 right-2 p-1.5 rounded-lg text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Calculations Footer */}
            {wishlist.length > 0 && (
              <div className="p-6 border-t border-white/5 space-y-3 bg-slate-950/20 backdrop-blur-md">
                <button
                  onClick={() => {
                    wishlist.forEach((item) => {
                      addToCart(item, item.sizes[0], item.colors[0]);
                    });
                    // clear wishlist
                    wishlist.forEach((item) => toggleWishlist(item));
                    setWishlistOpen(false);
                  }}
                  className="w-full py-4 rounded-xl bg-white/5 border border-white/10 hover:border-theme-primary/50 text-white font-bold font-display uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-white/10 active:scale-95 transition-all"
                >
                  Add All to Bag
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
