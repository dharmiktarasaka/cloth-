import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingCart, Star } from 'lucide-react';

export const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct, setCartOpen } = useShop();
  
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [hovered, setHovered] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const isFavorite = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, selectedSize, selectedColor);
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    addToCart(product, selectedSize, selectedColor);
    setCartOpen(true);
  };

  const handleCardClick = () => {
    setQuickViewProduct(product);
  };

  return (
    <motion.div
      onClick={handleCardClick}
      onMouseEnter={() => {
        setHovered(true);
        if (product.images.length > 1) setActiveImageIdx(1);
      }}
      onMouseLeave={() => {
        setHovered(false);
        setActiveImageIdx(0);
      }}
      className="glass group rounded-2xl p-4 cursor-pointer relative overflow-hidden transition-all duration-500 hover:border-theme-primary/50 hover:shadow-lg hover:shadow-theme-glow/10 flex flex-col justify-between"
      whileHover={{ y: -8 }}
    >
      
      {/* Floating Badges & Action Buttons */}
      <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-4 bg-slate-900/50">
        
        {/* Secondary image transition on hover */}
        <img
          src={product.images[activeImageIdx]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 scale-100 group-hover:scale-105"
        />

        {/* Wishlist toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md border transition-all duration-300 z-10 ${
            isFavorite
              ? 'bg-red-500/20 border-red-500 text-red-400'
              : 'bg-slate-950/40 border-white/10 text-slate-300 hover:text-white hover:border-white/30'
          }`}
          title={isFavorite ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4.5 h-4.5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View trigger icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setQuickViewProduct(product);
          }}
          className="absolute bottom-3 left-3 p-2.5 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/10 text-slate-300 hover:text-white hover:border-white/30 transition-all opacity-0 group-hover:opacity-100 z-10 hidden sm:block"
          title="Quick View"
        >
          <Eye className="w-4.5 h-4.5" />
        </button>

        {/* Seasonal Tag overlay */}
        <div className="absolute top-3 left-3 px-2 py-0.5 rounded text-[9px] font-black tracking-wider uppercase bg-theme-primary text-slate-950 shadow shadow-theme-glow">
          {product.season}
        </div>
      </div>

      {/* Info Section */}
      <div className="space-y-2 flex-grow">
        
        {/* Rating and Reviews */}
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <div className="flex text-amber-400">
            <Star className="w-3.5 h-3.5 fill-current" />
          </div>
          <span className="font-bold text-slate-200">{product.rating}</span>
          <span className="text-[10px]">({product.reviewsCount} reviews)</span>
        </div>

        {/* Product Name */}
        <h4 className="text-base font-bold font-display text-white group-hover:text-theme-primary transition-colors line-clamp-1">
          {product.name}
        </h4>

        {/* Price Tag */}
        <p className="text-lg font-black text-theme-primary font-display">
          ${product.price}
        </p>

        {/* Color variants selector bubbles */}
        <div className="flex items-center gap-2 pt-1" onClick={(e) => e.stopPropagation()}>
          {product.colors.map((color) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color)}
              className={`w-5 h-5 rounded-full border transition-all flex items-center justify-center ${
                selectedColor.name === color.name
                  ? 'border-theme-primary scale-110'
                  : 'border-transparent hover:scale-105'
              }`}
              title={color.name}
            >
              <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: color.hex }} />
            </button>
          ))}
        </div>

        {/* Sizes selector chips */}
        {product.sizes.length > 1 && (
          <div className="flex flex-wrap items-center gap-1 pt-1" onClick={(e) => e.stopPropagation()}>
            {product.sizes.map((sz) => (
              <button
                key={sz}
                onClick={() => setSelectedSize(sz)}
                className={`text-[10px] px-2 py-1 rounded border transition-all ${
                  selectedSize === sz
                    ? 'border-theme-primary bg-theme-primary/10 text-theme-primary font-bold'
                    : 'border-white/5 bg-white/5 text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Action Buttons Row */}
      <div className="flex gap-2 pt-4 border-t border-white/5 mt-4" onClick={(e) => e.stopPropagation()}>
        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="flex-grow py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 hover:border-theme-primary/50 text-slate-200 hover:text-white font-bold font-display text-xs flex items-center justify-center gap-1.5 transition-all hover:bg-white/10 active:scale-95"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          Add
        </button>

        {/* Buy Now */}
        <button
          onClick={handleBuyNow}
          className="py-2.5 px-4 rounded-xl bg-theme-primary text-slate-950 font-bold font-display text-xs hover:bg-theme-primary-hover shadow-md shadow-theme-glow/10 hover:shadow-theme-glow/20 active:scale-95 transition-all"
        >
          Buy Now
        </button>
      </div>

    </motion.div>
  );
};
