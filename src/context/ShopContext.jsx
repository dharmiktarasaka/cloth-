import React, { createContext, useState, useContext, useEffect } from 'react';
import { products } from '../data/products';
import confetti from 'canvas-confetti';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [season, setSeason] = useState('winter'); // default is winter
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Switch seasons smoothly
  const changeSeason = (newSeason) => {
    if (['winter', 'summer', 'monsoon'].includes(newSeason)) {
      setSeason(newSeason);
    }
  };

  // Cart operations
  const addToCart = (product, size, color, quantity = 1) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor.name === color.name
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      }

      return [
        ...prevCart,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          selectedSize: size,
          selectedColor: color,
          quantity,
          season: product.season
        }
      ];
    });
    
    // Trigger small micro-celebration/animation
    confetti({
      particleCount: 40,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: season === 'winter' ? ['#A5F3FC', '#38BDF8', '#0284C7'] :
              season === 'summer' ? ['#FDE047', '#F97316', '#EF4444'] :
                                    ['#059669', '#3B82F6', '#8B5CF6']
    });
  };

  const removeFromCart = (id, size, colorName) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(item.id === id && item.selectedSize === size && item.selectedColor.name === colorName)
      )
    );
  };

  const updateCartQuantity = (id, size, colorName, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id, size, colorName);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.selectedSize === size && item.selectedColor.name === colorName
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Wishlist operations
  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.find((item) => item.id === product.id);
      if (exists) {
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        return [...prevWishlist, product];
      }
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  // Checkout Simulation
  const simulateCheckout = () => {
    // Beautiful massive confetti explosion
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#38BDF8', '#FBBF24', '#34D399', '#F472B6']
    });
    setCart([]);
    setCartOpen(false);
  };

  // Sync season styling to root element
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-season', season);
  }, [season]);

  const activeProducts = products.filter((p) => p.season === season);

  return (
    <ShopContext.Provider
      value={{
        season,
        changeSeason,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        wishlist,
        toggleWishlist,
        isInWishlist,
        cartOpen,
        setCartOpen,
        wishlistOpen,
        setWishlistOpen,
        quickViewProduct,
        setQuickViewProduct,
        activeProducts,
        simulateCheckout
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);
