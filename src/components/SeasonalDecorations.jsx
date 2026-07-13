import React, { useEffect, useRef, useState } from 'react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';

export const SeasonalDecorations = () => {
  const { season } = useShop();
  const canvasRef = useRef(null);
  const [lightningActive, setLightningActive] = useState(false);

  // Canvas particle logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle arrays
    let particles = [];
    const maxParticles = 120;

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < maxParticles; i++) {
        if (season === 'winter') {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 3 + 1,
            d: Math.random() * maxParticles,
            speed: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.6 + 0.2
          });
        } else if (season === 'summer') {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 4 + 1.5,
            speed: Math.random() * 0.4 + 0.1,
            angle: Math.random() * Math.PI * 2,
            opacity: Math.random() * 0.4 + 0.1
          });
        } else if (season === 'monsoon') {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * -20,
            l: Math.random() * 15 + 10,
            xs: Math.random() * 1.5 - 0.75,
            ys: Math.random() * 10 + 12,
            opacity: Math.random() * 0.3 + 0.1
          });
        }
      }
    };
    initParticles();

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (season === 'winter') {
        // Snow drawing
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        particles.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
          ctx.fill();

          // Update position
          p.y += p.speed;
          p.x += Math.sin(p.d / 30) * 0.5;

          // Wrap snow
          if (p.y > canvas.height) {
            p.y = -10;
            p.x = Math.random() * canvas.width;
          }
          if (p.x > canvas.width) p.x = 0;
          else if (p.x < 0) p.x = canvas.width;
        });
      } else if (season === 'summer') {
        // Golden Sunbeams/Glow-dust
        particles.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(253, 224, 71, ${p.opacity})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#fbbf24';
          ctx.fill();
          ctx.shadowBlur = 0; // reset shadow

          // Update position (slowly floating up & sideways)
          p.y -= p.speed;
          p.x += Math.sin(p.angle) * 0.2;
          p.angle += 0.01;

          if (p.y < -10) {
            p.y = canvas.height + 10;
            p.x = Math.random() * canvas.width;
          }
        });
      } else if (season === 'monsoon') {
        // Rain drawing
        ctx.strokeStyle = 'rgba(174, 207, 238, 0.3)';
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';

        particles.forEach((p) => {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.xs, p.y + p.l);
          ctx.strokeStyle = `rgba(156, 163, 175, ${p.opacity})`;
          ctx.stroke();

          // Update position
          p.y += p.ys;
          p.x += p.xs;

          if (p.y > canvas.height) {
            p.y = Math.random() * -20;
            p.x = Math.random() * canvas.width;
          }
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    // Monsoon lightning interval trigger
    let lightningInterval;
    if (season === 'monsoon') {
      lightningInterval = setInterval(() => {
        // 20% chance of lightning every 6 seconds
        if (Math.random() < 0.25) {
          setLightningActive(true);
          setTimeout(() => setLightningActive(false), 80);
          setTimeout(() => {
            if (Math.random() < 0.5) {
              setLightningActive(true);
              setTimeout(() => setLightningActive(false), 50);
            }
          }, 150);
        }
      }, 6000);
    }

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
      if (lightningInterval) clearInterval(lightningInterval);
    };
  }, [season]);

  // Frog hopping logic
  const [frogHopping, setFrogHopping] = useState(false);
  const triggerFrogHop = () => {
    if (frogHopping) return;
    setFrogHopping(true);
    setTimeout(() => setFrogHopping(false), 1200);
  };

  return (
    <>
      {/* Dynamic Background Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0 transition-opacity duration-1000"
      />

      {/* Lightning Flash Overlay for Monsoon */}
      {season === 'monsoon' && (
        <div
          className={`fixed inset-0 bg-white pointer-events-none z-50 transition-opacity duration-75 ${
            lightningActive ? 'opacity-20' : 'opacity-0'
          }`}
        />
      )}

      {/* ABSOLUTE SEASONAL DECORATIVE LAYER */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
        <AnimatePresence mode="wait">
          {season === 'winter' && (
            <motion.div
              key="winter-decor"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              {/* Pine Trees in Corners */}
              <div className="absolute bottom-0 left-4 w-32 h-48 opacity-20 hidden md:block">
                <svg viewBox="0 0 100 150" fill="#cbd5e1" className="w-full h-full">
                  <polygon points="50,10 20,60 80,60" />
                  <polygon points="50,40 10,90 90,90" />
                  <polygon points="50,70 5,130 95,130" />
                  <rect x="44" y="130" width="12" height="20" fill="#475569" />
                </svg>
              </div>

              {/* Wandering cute Penguin */}
              <motion.div
                className="absolute bottom-0 pointer-events-auto cursor-pointer"
                style={{ bottom: '2px' }}
                initial={{ x: '-10%' }}
                animate={{ x: '110%' }}
                transition={{
                  repeat: Infinity,
                  duration: 40,
                  ease: 'linear'
                }}
              >
                <div className="w-12 h-14 relative" title="Wandering Penguin">
                  {/* Body SVG */}
                  <svg viewBox="0 0 50 60" className="w-full h-full">
                    {/* Main body */}
                    <ellipse cx="25" cy="35" rx="18" ry="22" fill="#0f172a" />
                    {/* Belly */}
                    <ellipse cx="25" cy="38" rx="12" ry="17" fill="#ffffff" />
                    {/* Eyes */}
                    <circle cx="20" cy="22" r="3" fill="#ffffff" />
                    <circle cx="20" cy="22" r="1.5" fill="#000000" />
                    <circle cx="30" cy="22" r="3" fill="#ffffff" />
                    <circle cx="30" cy="22" r="1.5" fill="#000000" />
                    {/* Beak */}
                    <polygon points="25,24 22,28 28,28" fill="#fb923c" />
                    {/* Feet */}
                    <ellipse cx="17" cy="56" rx="5" ry="3" fill="#fb923c" />
                    <ellipse cx="33" cy="56" rx="5" ry="3" fill="#fb923c" />
                    {/* Scarf */}
                    <rect x="15" y="32" width="20" height="4" rx="2" fill="#ef4444" />
                    <rect x="28" y="32" width="4" height="12" rx="1" fill="#ef4444" />
                  </svg>
                </div>
              </motion.div>
            </motion.div>
          )}

          {season === 'summer' && (
            <motion.div
              key="summer-decor"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              {/* Floating Seagulls in sky */}
              <motion.div
                className="absolute top-20 left-10 w-16 h-8 opacity-40"
                animate={{
                  y: [0, -10, 0],
                  x: [0, 20, 0]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 8,
                  ease: 'easeInOut'
                }}
              >
                <svg viewBox="0 0 100 50" fill="none" stroke="#bae6fd" strokeWidth="3">
                  <path d="M10,25 Q30,10 50,25 Q70,10 90,25" />
                </svg>
              </motion.div>

              <motion.div
                className="absolute top-32 right-1/4 w-12 h-6 opacity-30"
                animate={{
                  y: [0, -15, 0],
                  x: [0, -15, 0]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: 'easeInOut',
                  delay: 2
                }}
              >
                <svg viewBox="0 0 100 50" fill="none" stroke="#bae6fd" strokeWidth="3">
                  <path d="M10,25 Q30,10 50,25 Q70,10 90,25" />
                </svg>
              </motion.div>

              {/* Tropical Leaves Hanging top-right */}
              <div className="absolute -top-12 -right-12 w-48 h-48 opacity-15 hidden md:block">
                <svg viewBox="0 0 200 200" fill="#facc15" className="w-full h-full transform rotate-90">
                  <path d="M 0 0 C 40 80, 80 120, 200 200 C 120 160, 80 120, 0 0" />
                  <path d="M 30 20 C 60 70, 90 90, 160 140 C 110 110, 80 90, 30 20" />
                  <path d="M 50 10 C 90 60, 100 70, 140 100 C 90 80, 70 60, 50 10" />
                </svg>
              </div>
            </motion.div>
          )}

          {season === 'monsoon' && (
            <motion.div
              key="monsoon-decor"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              {/* Cute Frog at bottom right */}
              <motion.div
                className="absolute bottom-4 right-8 pointer-events-auto cursor-pointer flex flex-col items-center"
                onClick={triggerFrogHop}
                animate={
                  frogHopping
                    ? {
                        y: [0, -90, -90, 0],
                        x: [0, -30, -60, -90],
                        rotate: [0, -10, 10, 0]
                      }
                    : { y: 0, x: 0 }
                }
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              >
                <div className="relative group">
                  <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-theme-primary text-slate-900 font-bold px-2 py-0.5 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Click to Leap!
                  </span>
                  <svg viewBox="0 0 60 50" className="w-14 h-12">
                    {/* Frog shape */}
                    <ellipse cx="30" cy="32" rx="20" ry="14" fill="#10b981" />
                    {/* Eyes */}
                    <circle cx="18" cy="18" r="7" fill="#10b981" />
                    <circle cx="18" cy="18" r="4" fill="#ffffff" />
                    <circle cx="19" cy="19" r="2" fill="#000000" />
                    <circle cx="42" cy="18" r="7" fill="#10b981" />
                    <circle cx="42" cy="18" r="4" fill="#ffffff" />
                    <circle cx="41" cy="19" r="2" fill="#000000" />
                    {/* Cheeks */}
                    <circle cx="14" cy="32" r="3" fill="#f43f5e" opacity="0.6" />
                    <circle cx="46" cy="32" r="3" fill="#f43f5e" opacity="0.6" />
                    {/* Mouth */}
                    <path d="M 22 36 Q 30 42 38 36" stroke="#047857" strokeWidth="3" fill="none" />
                    {/* Feet */}
                    <ellipse cx="14" cy="45" rx="6" ry="3" fill="#059669" />
                    <ellipse cx="46" cy="45" rx="6" ry="3" fill="#059669" />
                  </svg>
                </div>
              </motion.div>

              {/* Drifting Paper Boat */}
              <motion.div
                className="absolute bottom-8"
                style={{ bottom: '15px' }}
                initial={{ x: '110%' }}
                animate={{ x: '-10%', y: [0, 3, -2, 0] }}
                transition={{
                  x: { repeat: Infinity, duration: 32, ease: 'linear' },
                  y: { repeat: Infinity, duration: 4, ease: 'easeInOut' }
                }}
              >
                <div className="w-14 h-8 opacity-75">
                  <svg viewBox="0 0 100 50" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2">
                    {/* Base hull */}
                    <polygon points="10,35 90,35 75,48 25,48" />
                    {/* Sail */}
                    <polygon points="50,5 50,35 80,35" fill="#f1f5f9" />
                    <polygon points="50,12 50,35 25,35" fill="#cbd5e1" />
                  </svg>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
