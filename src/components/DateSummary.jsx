import React from 'react';
import { motion } from 'framer-motion';
import { useDateChoices } from '../context/DateContext';

/**
 * Glassmorphism summary card displayed between the Letter and Proposal
 * sections. Shows every choice the user made in the Questions section,
 * animated in one-by-one. If a choice hasn't been made it shows a
 * friendly placeholder instead.
 */

const SUMMARY_ITEMS = [
  { key: 'drink',   icon: '☕', label: 'Drink',   fallback: 'Not chosen yet' },
  { key: 'time',    icon: '🕒', label: 'Time',    fallback: 'Not chosen yet' },
  { key: 'place',   icon: '📍', label: 'Place',   fallback: 'Not chosen yet' },
  { key: 'dessert', icon: '🍰', label: 'Dessert', fallback: 'Not chosen yet' },
];

/* Stagger animation for list items */
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden:   { opacity: 0, x: -20 },
  visible:  { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function DateSummary() {
  const { choices, completedCount } = useDateChoices();
  const total = SUMMARY_ITEMS.length;

  return (
    <section id="summary" className="relative section-pad" style={{ zIndex: 1 }}>
      <div className="max-w-xl mx-auto px-4">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-pink-400/70 text-xs tracking-widest uppercase mb-3 font-medium">
            Putting it all together
          </p>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            ✨ Our Perfect Coffee Date
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Summary card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong rounded-3xl p-8 md:p-10"
          style={{ boxShadow: '0 0 60px rgba(255,77,141,0.10)' }}
        >
          {/* Completion badge */}
          <div className="flex items-center justify-between mb-8">
            <p
              className="text-white/80 text-sm font-medium"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Based on your choices
            </p>
            <span
              className="text-xs px-3 py-1 rounded-full font-semibold"
              style={{
                background: completedCount === total
                  ? 'linear-gradient(135deg, #FF4D8D, #FFD166)'
                  : 'rgba(255,255,255,0.08)',
                color: completedCount === total ? '#fff' : 'rgba(255,255,255,0.4)',
              }}
            >
              {completedCount}/{total} selected
            </span>
          </div>

          {/* Animated list of choices */}
          <motion.ul
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            {SUMMARY_ITEMS.map(({ key, icon, label, fallback }) => {
              const value   = choices[key];
              const hasValue = Boolean(value);

              return (
                <motion.li key={key} variants={item}>
                  <div
                    className="flex items-center gap-4 rounded-2xl px-5 py-4 transition-all duration-300"
                    style={{
                      background: hasValue
                        ? 'rgba(255,77,141,0.10)'
                        : 'rgba(255,255,255,0.04)',
                      border: hasValue
                        ? '1px solid rgba(255,77,141,0.30)'
                        : '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    {/* Icon bubble */}
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{
                        background: hasValue
                          ? 'linear-gradient(135deg, rgba(255,77,141,0.25), rgba(244,114,182,0.15))'
                          : 'rgba(255,255,255,0.05)',
                      }}
                    >
                      {icon}
                    </div>

                    {/* Label + value */}
                    <div className="flex-1 min-w-0">
                      <p className="text-white/40 text-xs uppercase tracking-wider mb-0.5">
                        {label}
                      </p>
                      <p
                        className="font-semibold text-sm md:text-base truncate"
                        style={{
                          color: hasValue ? '#fff' : 'rgba(255,255,255,0.25)',
                          fontFamily: "'Poppins', sans-serif",
                        }}
                      >
                        {value || fallback}
                      </p>
                    </div>

                    {/* Check / pending indicator */}
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{
                        background: hasValue
                          ? 'linear-gradient(135deg, #FF4D8D, #FFD166)'
                          : 'rgba(255,255,255,0.06)',
                        color: hasValue ? '#fff' : 'rgba(255,255,255,0.2)',
                      }}
                    >
                      {hasValue ? '✓' : '·'}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>

          {/* Closing message — only when all 4 are done */}
          {completedCount === total && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-center text-pink-400/70 text-sm mt-8 font-light"
            >
              Sounds like the perfect date to me ❤️
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
