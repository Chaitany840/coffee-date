import React from 'react';
import { motion } from 'framer-motion';
import { useRipple } from '../hooks/useRipple';
import { useDateChoices } from '../context/DateContext';

/**
 * Final full-screen proposal section.
 * Both buttons lead to the success state — no trick interactions.
 */
export default function Proposal({ onAccept }) {
  const ripple = useRipple();
  const { completedCount } = useDateChoices();
  const total = 4;

  const handleClick = (e) => {
    ripple(e);
    setTimeout(onAccept, 200);
  };

  return (
    <section
      id="proposal"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 section-pad"
      style={{ zIndex: 1 }}
    >
      {/* Soft glow behind heading */}
      <div
        className="absolute rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ width: 500, height: 500, background: 'radial-gradient(circle, #FF4D8D, transparent)' }}
      />

      {/* Coffee cup icon */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 120, delay: 0.1 }}
        className="text-6xl md:text-7xl mb-8 select-none"
      >
        ☕
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-pink-400/70 text-xs tracking-widest uppercase mb-4 font-medium"
      >
        The moment I've been building up to
      </motion.p>

      {/* Main heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="font-bold leading-tight mb-4 max-w-xl"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(1.8rem, 5vw, 3.2rem)',
        }}
      >
        I'd love to take you out for{' '}
        <span className="gradient-text-animated">a coffee</span>{' '}
        sometime.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.45 }}
        className="text-white/60 text-base md:text-lg mb-4 font-light"
      >
        Would you like to go with me? ☕
      </motion.p>

      {/* Soft nudge if not all questions answered */}
      {completedCount < total && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-white/30 text-xs mb-8"
        >
          (Tip: answer the fun questions above so I can personalise the WhatsApp message ✨)
        </motion.p>
      )}

      {completedCount === total && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-pink-400/60 text-xs mb-8"
        >
          All your choices are saved — I'll include them in the message ❤️
        </motion.p>
      )}

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.55 }}
        className="flex flex-col sm:flex-row gap-4 items-center"
      >
        {/* Primary CTA */}
        <motion.button
          whileHover={{ scale: 1.06, boxShadow: '0 0 50px rgba(255,77,141,0.55)' }}
          whileTap={{ scale: 0.96 }}
          onClick={handleClick}
          className="ripple-btn px-9 py-4 rounded-2xl text-white font-semibold text-base tracking-wide cursor-none"
          style={{
            background: 'linear-gradient(135deg, #FF4D8D, #F472B6)',
            boxShadow: '0 0 28px rgba(255,77,141,0.4)',
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          ❤️ Yes, I'd love to!
        </motion.button>

        {/* Secondary CTA — equally positive */}
        <motion.button
          whileHover={{ scale: 1.04, background: 'rgba(255,255,255,0.12)' }}
          whileTap={{ scale: 0.96 }}
          onClick={handleClick}
          className="ripple-btn px-9 py-4 rounded-2xl text-white/80 font-medium text-base tracking-wide cursor-none"
          style={{
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.15)',
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          😊 Let's plan it together!
        </motion.button>
      </motion.div>
    </section>
  );
}
