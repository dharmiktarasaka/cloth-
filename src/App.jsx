import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { SeasonalDecorations } from './components/SeasonalDecorations';
import { Footer } from './components/Footer';

// Pages
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

// Scroll restoration to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Global Layout wrapper containing cursor glow and page containers
const AppLayout = () => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile touch screens to disable mouse cursor glow
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width: 768px)').matches || ('ontouchstart' in window));
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile]);

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden">
      
      {/* Dynamic Cursor Glow (Desktop Only) */}
      {!isMobile && (
        <div
          className="cursor-glow"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
          }}
        />
      )}

      {/* Dynamic Background Canvas Weather particles */}
      <SeasonalDecorations />

      {/* Main UI layout */}
      <div className="relative z-10 flex flex-col justify-between min-h-screen">
        <Navbar />
        
        {/* Pages Content Container */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>

      {/* Slide-out side drawer panels & Quick details modal */}
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />

    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <Router>
        <ScrollToTop />
        <AppLayout />
      </Router>
    </ShopProvider>
  );
}
