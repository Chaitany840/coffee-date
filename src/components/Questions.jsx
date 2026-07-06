import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDateChoices } from '../context/DateContext';

/**
 * Question definitions.
 * `id` must match a key in DateContext's DEFAULT_CHOICES.
 */
const QUESTIONS = [
  {
    id: 'drink',
    question: 'What should we have?',
    options: [
      { emoji: '☕', label: 'Coffee' },
      { emoji: '🍵', label: 'Tea'    },
    ],
  },
  {
    id: 'time',
    question: 'Perfect time?',
    options: [
      { emoji: '🌅', label: 'Morning' },
      { emoji: '🌇', label: 'Evening' },
    ],
  },
  {
    id: 'place',
    question: 'What sounds fun?',
    options: [
      { emoji: '📚', label: 'Cozy Café'  },
      { emoji: '🌳', label: 'Park Walk'  },
    ],
  },
  {
    id: 'dessert',
    question: 'Dessert?',
    options: [
      { emoji: '🍰', label: 'Cake'      },
      { emoji: '🍦', label: 'Ice Cream' },
    ],
  },
];

/* ─── Single Option Button ───────────────────────────────────────────────── */
function OptionButton({ opt, isSelected, onSelect }) {
  return (
    <motion.button
      onClick={onSelect}
      /* Entrance pop on selection */
      animate={isSelected
        ? { scale: [1, 1.08, 1.02], transition: { duration: 0.35 } }
        : { scale: 1 }
      }
      whileHover={{ scale: isSelected ? 1.04 : 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2 cursor-none transition-colors duration-200"
      style={{
        background: isSelected
          ? 'linear-gradient(135deg, #FF4D8D 0%, #F472B6 100%)'
          : 'rgba(255,255,255,0.07)',
        border: isSelected
          ? '1.5px solid rgba(255,77,141,0.8)'
          : '1px solid rgba(255,255,255,0.12)',
        color: isSelected ? '#fff' : 'rgba(255,255,255,0.55)',
        boxShadow: isSelected
          ? '0 0 22px rgba(255,77,141,0.45), 0 0 6px rgba(255,77,141,0.25) inset'
          : 'none',
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <span className="text-lg leading-none">{opt.emoji}</span>
      <span>{opt.label}</span>

      {/* Checkmark badge */}
      <AnimatePresence>
        {isSelected && (
          <motion.span
            key="check"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
            style={{ background: '#FFD166', color: '#0F172A' }}
          >
            ✓
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/* ─── Single Question Card ───────────────────────────────────────────────── */
function QuestionCard({ q, index }) {
  const { choices, setChoice } = useDateChoices();
  const selected = choices[q.id];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      /* Card glows pink when a choice has been made */
      style={{
        boxShadow: selected ? '0 0 28px rgba(255,77,141,0.15)' : 'none',
        transition: 'box-shadow 0.4s ease',
      }}
      className="glass rounded-2xl p-6 md:p-8 flex flex-col gap-5"
    >
      {/* Question text */}
      <p
        className="text-white/90 font-semibold text-base md:text-lg text-center"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {q.question}
      </p>

      {/* Options */}
      <div className="flex gap-3 justify-center flex-wrap">
        {q.options.map((opt) => (
          <OptionButton
            key={opt.label}
            opt={opt}
            isSelected={selected === opt.label}
            onSelect={() => setChoice(q.id, opt.label)}
          />
        ))}
      </div>

      {/* Confirmation text */}
      <AnimatePresence>
        {selected && (
          <motion.p
            key="confirm"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="text-center text-pink-400/80 text-sm"
          >
            {q.options.find(o => o.label === selected)?.emoji}{' '}
            <span className="font-medium">{selected}</span> — great pick ✨
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── Section ────────────────────────────────────────────────────────────── */
export default function Questions() {
  const { completedCount } = useDateChoices();
  const total = QUESTIONS.length;

  return (
    <section id="questions" className="relative section-pad" style={{ zIndex: 1 }}>
      <div className="max-w-2xl mx-auto px-4">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-pink-400/70 text-xs tracking-widest uppercase mb-3 font-medium">
            Let's figure it out
          </p>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Fun Questions
          </h2>
          <div className="section-divider" />
          <p className="text-white/40 text-sm mt-4">
            Tap to pick your favourite — no wrong answers here.
          </p>
        </motion.div>

        {/* Progress indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 flex flex-col items-center gap-2"
        >
          <p className="text-white/30 text-xs">
            {completedCount} of {total} answered
          </p>
          <div className="w-48 h-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #FF4D8D, #FFD166)' }}
              animate={{ width: `${(completedCount / total) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </motion.div>

        {/* Question cards */}
        <div className="flex flex-col gap-5">
          {QUESTIONS.map((q, i) => (
            <QuestionCard key={q.id} q={q} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
