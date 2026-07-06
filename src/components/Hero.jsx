import React from 'react';
import { motion } from 'framer-motion';
import { useRipple } from '../hooks/useRipple';

/* Staggered word-reveal for the heading lines */
const lineVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const ripple = useRipple();

  const scrollDown = (e) => {
    ripple(e);
    setTimeout(() => {
      document.querySelector('#story')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 section-pad"
      style={{ zIndex: 1 }}
    >
      {/* Decorative ring */}
      <motion.div
        className="absolute rounded-full border border-pink-500/10"
        style={{ width: 600, height: 600 }}
        animate={{ scale: [1, 1.05, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute rounded-full border border-pink-300/5"
        style={{ width: 800, height: 800 }}
        animate={{ scale: [1.05, 1, 1.05], rotate: [360, 180, 0] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />

      {/* Tag line above heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="glass rounded-full px-4 py-1.5 text-xs text-pink-300/80 tracking-widest uppercase mb-8 inline-flex items-center gap-2"
      >
        <span className="text-base">✨</span> Something I made just for you
      </motion.div>

      {/* Main heading — "Hi, [Name] 👋" */}
      <motion.h1
        custom={0}
        variants={lineVariants}
        initial="hidden"
        animate="visible"
        className="font-bold leading-tight mb-3"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(2.5rem, 7vw, 5rem)',
        }}
      >
        Hi,{' '}
        <span className="gradient-text-animated">Pookie</span>{' '}
        <span className="not-italic">👋</span>
      </motion.h1>

      {/* Sub-heading */}
      <motion.p
        custom={1}
        variants={lineVariants}
        initial="hidden"
        animate="visible"
        className="text-white/70 mb-2 font-light"
        style={{ fontSize: 'clamp(1.1rem, 3vw, 1.5rem)', fontFamily: "'Poppins', sans-serif" }}
      >
        I made something special just for you.
      </motion.p>

      <motion.p
        custom={2}
        variants={lineVariants}
        initial="hidden"
        animate="visible"
        className="text-pink-400/80 mb-12"
        style={{ fontSize: 'clamp(0.95rem, 2.5vw, 1.2rem)', fontFamily: "'Poppins', sans-serif" }}
      >
        Please stay till the end ❤️
      </motion.p>

      {/* CTA Button */}
      <motion.button
        custom={3}
        variants={lineVariants}
        initial="hidden"
        animate="visible"
        whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,77,141,0.5)' }}
        whileTap={{ scale: 0.97 }}
        onClick={scrollDown}
        className="ripple-btn relative px-10 py-4 rounded-2xl text-white font-semibold text-base tracking-wide cursor-none transition-shadow duration-300"
        style={{
          background: 'linear-gradient(135deg, #FF4D8D 0%, #F472B6 100%)',
          boxShadow: '0 0 24px rgba(255,77,141,0.35)',
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        Begin Our Story ✨
      </motion.button>

      {/* Scroll indicator arrow */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 text-white/20 text-2xl select-none"
      >
        ↓
      </motion.div>
    </section>
  );
}
