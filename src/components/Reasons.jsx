import React from 'react';
import { motion } from 'framer-motion';

/* Cards data */
const REASONS = [
  { icon: '😊', label: 'Your Smile',          desc: "It genuinely lights up the room." },
  { icon: '🌸', label: 'Your Kindness',        desc: "The way you treat people says everything." },
  { icon: '😂', label: 'Your Sense of Humour', desc: "You make ordinary moments actually fun." },
  { icon: '✨', label: 'Your Personality',      desc: "Completely one-of-a-kind — in the best way." },
  { icon: '💛', label: 'Your Positivity',       desc: "You carry a warmth that's genuinely contagious." },
  { icon: '☕', label: 'Talking With You',      desc: "Conversations with you feel easy and real." },
];

/* Stagger container */
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const card = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Reasons() {
  return (
    <section id="reasons" className="relative section-pad" style={{ zIndex: 1 }}>
      <div className="max-w-5xl mx-auto px-4">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-pink-400/70 text-xs tracking-widest uppercase mb-3 font-medium">The honest truth</p>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What I Like About You
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Grid of glass cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {REASONS.map((r) => (
            <motion.div
              key={r.label}
              variants={card}
              whileHover={{
                scale: 1.04,
                background: 'rgba(255,77,141,0.12)',
                boxShadow: '0 0 30px rgba(255,77,141,0.2)',
                transition: { duration: 0.2 },
              }}
              className="glass rounded-2xl p-6 flex flex-col items-center text-center gap-3 cursor-none transition-colors duration-200"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-1"
                style={{ background: 'linear-gradient(135deg, rgba(255,77,141,0.2), rgba(244,114,182,0.2))' }}
              >
                {r.icon}
              </div>
              <h3
                className="text-white font-semibold text-base"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {r.label}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
