import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useRipple } from '../hooks/useRipple';
import { useDateChoices } from '../context/DateContext';

/**
 * HOW THIS WORKS
 * ──────────────
 * When she clicks Submit, the choices are POSTed silently to Formspree.
 * You receive an email instantly AND can view all submissions at:
 *   https://formspree.io/forms
 *
 * SETUP (one-time, 2 minutes):
 *   1. Go to https://formspree.io  →  sign up free
 *   2. Create a new form  →  copy your Form ID (looks like "xpwzgkqr")
 *   3. Replace REPLACE_WITH_YOUR_FORM_ID below with your actual ID
 */
const FORMSPREE_ID = 'mdarbjed';
const FORMSPREE_URL = `https://formspree.io/f/${FORMSPREE_ID}`;

/* ─── Floating heart ─────────────────────────────────────────────────────── */
function FloatHeart({ style }) {
  return (
    <motion.span
      className="fixed text-pink-400 select-none pointer-events-none"
      style={{ left: style.left, bottom: 0, fontSize: style.size, zIndex: 9500 }}
      initial={{ y: 0, opacity: 1 }}
      animate={{ y: -(window.innerHeight + 100), opacity: 0, rotate: style.rotate }}
      transition={{ duration: style.duration, delay: style.delay, ease: 'easeOut', repeat: Infinity }}
    >
      ♥
    </motion.span>
  );
}

const HEARTS = Array.from({ length: 12 }, (_, i) => ({
  left:     `${(i * 8 + 5) % 95}%`,
  size:     `${16 + (i % 5) * 8}px`,
  duration: 4 + (i % 4),
  delay:    i * 0.5,
  rotate:   i % 2 === 0 ? 15 : -15,
}));

/* ─── Summary row ────────────────────────────────────────────────────────── */
function SummaryRow({ icon, label, value, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center gap-3 text-sm"
    >
      <span className="text-base w-5 text-center">{icon}</span>
      <span className="text-white/40 w-16 shrink-0">{label}:</span>
      <span className="text-white/90 font-medium">{value || '—'}</span>
    </motion.div>
  );
}

/* ─── Main component ─────────────────────────────────────────────────────── */
export default function Success({ onBack }) {
  const ripple              = useRipple();
  const fired               = useRef(false);
  const { choices }         = useDateChoices();

  /* submission states: idle | loading | done | error */
  const [status, setStatus] = useState('idle');

  /* Launch confetti once on mount */
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    const end    = Date.now() + 4000;
    const colors = ['#FF4D8D', '#F472B6', '#FFD166', '#fff'];
    const frame  = () => {
      confetti({ particleCount: 4, angle: 60,  spread: 55, origin: { x: 0 }, colors });
      confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, []);

  /* Silent background POST to Formspree */
  const handleSubmit = async (e) => {
    ripple(e);
    if (status === 'loading' || status === 'done') return;

    setStatus('loading');

    try {
      const res = await fetch(FORMSPREE_URL, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          '☕ Drink':   choices.drink   || 'Not selected',
          '🕒 Time':   choices.time    || 'Not selected',
          '📍 Place':  choices.place   || 'Not selected',
          '🍰 Dessert': choices.dessert || 'Not selected',
          _subject: '💌 New Coffee Date Response!',
        }),
      });

      if (res.ok) {
        setStatus('done');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 section-pad overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {/* Floating hearts */}
      {HEARTS.map((h, i) => <FloatHeart key={i} style={h} />)}

      {/* Glowing orb */}
      <div
        className="absolute rounded-full blur-3xl opacity-25 pointer-events-none"
        style={{ width: 600, height: 600, background: 'radial-gradient(circle, #FF4D8D, #FFD166, transparent)' }}
      />

      {/* Card */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 14, delay: 0.2 }}
        className="glass-strong rounded-3xl p-8 md:p-12 max-w-md w-full relative"
      >
        {/* Big pulsing heart */}
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="text-6xl md:text-7xl mb-5 select-none"
        >
          ❤️
        </motion.div>

        <h2
          className="font-bold gradient-text-animated mb-2"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.6rem, 4.5vw, 2.5rem)' }}
        >
          You just made my day ❤️
        </h2>
        <p className="text-white/65 text-sm md:text-base font-light mb-1 leading-relaxed">
          I can't wait to spend time with you.
        </p>
        <p className="text-white/40 text-xs mb-8 font-light">
          Now let's plan our coffee date ☕
        </p>

        {/* Mini summary */}
        <div
          className="rounded-2xl p-5 mb-8 text-left flex flex-col gap-3"
          style={{ background: 'rgba(255,77,141,0.07)', border: '1px solid rgba(255,77,141,0.18)' }}
        >
          <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Your choices</p>
          <SummaryRow icon="☕" label="Drink"   value={choices.drink}   delay={0.5}  />
          <SummaryRow icon="🕒" label="Time"    value={choices.time}    delay={0.62} />
          <SummaryRow icon="📍" label="Place"   value={choices.place}   delay={0.74} />
          <SummaryRow icon="🍰" label="Dessert" value={choices.dessert} delay={0.86} />
        </div>

        {/* Submit button — changes based on status */}
        <AnimatePresence mode="wait">
          {status !== 'done' ? (
            <motion.button
              key="submit-btn"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              whileHover={status !== 'loading' ? { scale: 1.05, boxShadow: '0 0 50px rgba(255,77,141,0.5)' } : {}}
              whileTap={status !== 'loading' ? { scale: 0.95 } : {}}
              onClick={handleSubmit}
              disabled={status === 'loading'}
              className="ripple-btn w-full px-8 py-4 rounded-2xl text-white font-semibold text-sm md:text-base tracking-wide cursor-none flex items-center justify-center gap-2"
              style={{
                background: status === 'error'
                  ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                  : 'linear-gradient(135deg, #FF4D8D, #F472B6)',
                boxShadow: '0 0 24px rgba(255,77,141,0.35)',
                fontFamily: "'Poppins', sans-serif",
                opacity: status === 'loading' ? 0.75 : 1,
              }}
            >
              {status === 'loading' && (
                /* Spinner */
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                />
              )}
              {status === 'idle'    && 'Submit'}
              {status === 'loading' && 'Submitting…'}
              {status === 'error'   && 'Try again ↩'}
            </motion.button>
          ) : (
            /* Confirmation state */
            <motion.div
              key="confirmed"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 16 }}
              className="w-full py-4 rounded-2xl flex items-center justify-center gap-2 text-sm font-semibold"
              style={{
                background: 'rgba(255,209,102,0.12)',
                border: '1px solid rgba(255,209,102,0.35)',
                color: '#FFD166',
              }}
            >
              ✓ Submitted! I'll see your choices.
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back link */}
        <button
          onClick={onBack}
          className="block mt-5 mx-auto text-white/25 hover:text-white/50 text-xs cursor-none transition-colors duration-200"
        >
          ← Go back
        </button>
      </motion.div>
    </section>
  );
}
