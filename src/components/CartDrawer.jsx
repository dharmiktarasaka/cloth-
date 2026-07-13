import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

export const CartDrawer = () => {
  const { cartOpen, setCartOpen, cart, removeFromCart, updateCartQuantity, simulateCheckout } = useShop();
  
  // Promo code simulation
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);

  if (!cartOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const finalDiscount = subtotal * discount;
  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 15;
  const total = subtotal - finalDiscount + shipping;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'SEASONAL20') {
      setDiscount(0.20);
      setPromoApplied(true);
    } else {
      alert('Invalid promo code. Try "SEASONAL20" for 20% off!');
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    simulateCheckout();
    alert('Order Placed Successfully! Thank you for shopping with VÉLOUR.');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCartOpen(false)}
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        />

        {/* Sidebar Panel container */}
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
                <ShoppingBag className="w-5 h-5 text-theme-primary" />
                Shopping Bag
              </h2>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="p-4 rounded-full bg-white/5 border border-white/10 text-slate-500">
                    <ShoppingBag className="w-12 h-12" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Your bag is empty</h3>
                    <p className="text-sm text-theme-text-muted mt-1 max-w-[250px]">
                      Browse our seasonal lookbooks and add objects to your cart.
                    </p>
                  </div>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="px-6 py-2.5 rounded-xl bg-theme-primary text-slate-950 font-bold text-xs uppercase tracking-widest font-display hover:bg-theme-primary-hover transition-colors"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.id}-${item.selectedSize}-${item.selectedColor.name}`}
                    className="p-3 rounded-xl bg-white/5 border border-white/5 flex gap-4 items-center relative group"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-20 object-cover rounded-lg bg-slate-900"
                    />

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-bold text-white line-clamp-1 pr-6">
                          {item.name}
                        </h4>
                      </div>
                      
                      <div className="flex gap-2 text-[10px] text-slate-400 font-bold uppercase">
                        <span>Size: <span className="text-slate-200">{item.selectedSize}</span></span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          Color: 
                          <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: item.selectedColor.hex }} />
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        {/* Quantity triggers */}
                        <div className="flex items-center bg-black/30 rounded-lg border border-white/5 overflow-hidden">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.selectedSize, item.selectedColor.name, item.quantity - 1)}
                            className="p-1.5 text-slate-400 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-white">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.selectedSize, item.selectedColor.name, item.quantity + 1)}
                            className="p-1.5 text-slate-400 hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-black font-display text-theme-primary">
                          ${item.price * item.quantity}
                        </span>
                      </div>
                    </div>

                    {/* Remove button */}
                    <button
                      onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor.name)}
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
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/5 space-y-4 bg-slate-950/20 backdrop-blur-md">
                
                {/* Promo Code Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo Code (SEASONAL20)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    disabled={promoApplied}
                    className="flex-1 bg-white/5 border border-white/10 text-xs px-3 py-2 rounded-xl outline-none focus:border-theme-primary text-white placeholder-slate-400 disabled:opacity-50"
                  />
                  <button
                    onClick={handleApplyPromo}
                    disabled={promoApplied}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 hover:border-theme-primary/50 text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-[10px] text-emerald-400 font-bold">✓ Promo code "SEASONAL20" applied (20% discount)</p>
                )}

                {/* Subtotals */}
                <div className="space-y-2 text-sm text-slate-300">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-white">${subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>Discount (20%)</span>
                      <span>-${finalDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-bold text-white">
                      {shipping === 0 ? 'Free' : `$${shipping}`}
                    </span>
                  </div>
                  <div className="h-px bg-white/10 my-2" />
                  <div className="flex justify-between text-base font-extrabold text-white font-display">
                    <span>Total Cost</span>
                    <span className="text-theme-primary">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Shipping alert */}
                {shipping > 0 && (
                  <p className="text-[10px] text-slate-400 text-center">
                    Add <span className="text-theme-primary font-bold">${150 - subtotal}</span> more for FREE shipping.
                  </p>
                )}

                {/* Checkout Trigger */}
                <button
                  onClick={handleCheckout}
                  className="w-full py-4 rounded-xl bg-theme-primary hover:bg-theme-primary-hover text-slate-950 font-bold font-display uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-lg shadow-theme-glow/10 active:scale-95 transition-all"
                >
                  Confirm Purchase
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
