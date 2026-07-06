import React, { useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';

/* ─── Individual Floating Heart ────────────────────────────────────────── */
function FloatingHeart({ style }) {
  return (
    <div
      className="pointer-events-none select-none absolute text-pink-400 opacity-20"
      style={{ animation: `floatUp ${style.duration}s linear ${style.delay}s infinite`, ...style }}
    >
      {style.type === 'outline' ? '♡' : '♥'}
    </div>
  );
}

/* ─── Star particle ─────────────────────────────────────────────────────── */
function Star({ style }) {
  return (
    <div
      className="pointer-events-none select-none absolute rounded-full"
      style={{
        width: style.size,
        height: style.size,
        background: `rgba(255,255,255,${style.opacity})`,
        boxShadow: `0 0 ${style.glow}px rgba(255,209,102,0.8)`,
        animation: `pulse ${style.pulse}s ease-in-out infinite alternate`,
        ...style,
      }}
    />
  );
}

/* ─── Main Animated Background ─────────────────────────────────────────── */
export default function Background() {
  const mouse = useMousePosition();

  /* Generate deterministic hearts & stars once */
  const hearts = useMemo(() => (
    Array.from({ length: 18 }, (_, i) => ({
      left:     `${(i * 37 + 5) % 100}%`,
      top:      `${(i * 23 + 80) % 100}%`,
      fontSize: `${12 + (i % 5) * 6}px`,
      duration: 12 + (i % 7) * 3,
      delay:    (i * 1.4) % 10,
      type:     i % 3 === 0 ? 'outline' : 'solid',
    }))
  ), []);

  const stars = useMemo(() => (
    Array.from({ length: 60 }, (_, i) => ({
      left:    `${(i * 41 + 3) % 100}%`,
      top:     `${(i * 29 + 7) % 100}%`,
      size:    `${1 + (i % 3)}px`,
      opacity: 0.2 + (i % 5) * 0.1,
      glow:    2 + (i % 4),
      pulse:   2 + (i % 3),
    }))
  ), []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" style={{ zIndex: 0 }}>

      {/* Deep background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 20% 50%, rgba(255,77,141,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(244,114,182,0.06) 0%, transparent 60%), linear-gradient(180deg, #0F172A 0%, #0d1526 100%)',
        }}
      />

      {/* Mouse-follow glow */}
      <div
        className="absolute rounded-full transition-all duration-700 ease-out"
        style={{
          width: 400,
          height: 400,
          left: mouse.x - 200,
          top:  mouse.y - 200,
          background: 'radial-gradient(circle, rgba(255,77,141,0.07) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Slow-drifting gradient orbs */}
      <motion.div
        className="absolute rounded-full"
        style={{ width: 600, height: 600, top: '-10%', left: '-10%', background: 'radial-gradient(circle, rgba(255,77,141,0.05) 0%, transparent 70%)', filter: 'blur(60px)' }}
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{ width: 500, height: 500, bottom: '10%', right: '-5%', background: 'radial-gradient(circle, rgba(244,114,182,0.06) 0%, transparent 70%)', filter: 'blur(60px)' }}
        animate={{ x: [0, -30, 0], y: [0, -40, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{ width: 400, height: 400, top: '40%', left: '40%', background: 'radial-gradient(circle, rgba(255,209,102,0.04) 0%, transparent 70%)', filter: 'blur(60px)' }}
        animate={{ x: [0, 20, -20, 0], y: [0, -20, 20, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Stars */}
      {stars.map((s, i) => <Star key={i} style={s} />)}

      {/* Floating hearts */}
      {hearts.map((h, i) => <FloatingHeart key={i} style={h} />)}

      {/* Inline keyframes for the floatUp and pulse animations */}
      <style>{`
        @keyframes floatUp {
          0%   { transform: translateY(0) scale(1) rotate(0deg); opacity: 0.15; }
          10%  { opacity: 0.25; }
          90%  { opacity: 0.1; }
          100% { transform: translateY(-100vh) scale(0.6) rotate(20deg); opacity: 0; }
        }
        @keyframes pulse {
          0%   { opacity: 0.15; }
          100% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
}
