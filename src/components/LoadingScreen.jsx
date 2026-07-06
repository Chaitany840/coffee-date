import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Full-screen loading overlay shown for ~3 seconds before the main content
 * fades in. Displays a pulsing heart and a gentle message.
 */
export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    /* Increment progress bar from 0→100 over 2.8 s */
    let val = 0;
    const id = setInterval(() => {
      val += 1;
      setProgress(val);
      if (val >= 100) {
        clearInterval(id);
        setTimeout(onDone, 400); // slight pause at 100 %
      }
    }, 28);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
        className="fixed inset-0 z-[9000] flex flex-col items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #0F172A 0%, #1a0e2e 50%, #0F172A 100%)',
        }}
      >
        {/* Pulsing Heart */}
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-7xl mb-8 select-none"
          role="img"
          aria-label="heart"
        >
          ❤️
        </motion.div>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-white/80 text-lg font-light tracking-widest mb-10"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Preparing something special…
        </motion.p>

        {/* Progress bar */}
        <div className="w-48 h-1 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #FF4D8D, #FFD166)',
            }}
          />
        </div>

        {/* Floating tiny hearts */}
        {[...Array(6)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-pink-400/30 select-none"
            style={{
              left:     `${10 + i * 15}%`,
              bottom:   0,
              fontSize: `${14 + i * 4}px`,
            }}
            animate={{ y: [0, -(300 + i * 60)], opacity: [0.3, 0] }}
            transition={{
              duration: 4 + i,
              repeat:   Infinity,
              delay:    i * 0.8,
              ease:     'easeOut',
            }}
          >
            ♥
          </motion.span>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
