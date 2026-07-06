import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* The letter content */
const LETTER = `Hey,

I want to be straightforward with you — I genuinely enjoy spending time
with you. Our conversations feel easy and real, and every time we talk I
leave in a better mood than before.

I've been thinking for a while that I'd love to take you out for coffee.
Nothing extravagant — just the two of us, somewhere quiet and comfortable,
with good drinks and uninterrupted time to actually talk.

I respect you, and I hope this little gesture shows that. No pressure, no
expectations — just a genuine invitation from someone who thinks you're
pretty great and would love to know you better.

If you're up for it, I'd be really happy.

With warmth,
– Someone who thinks you deserve a good coffee ☕`;

export default function Letter() {
  const [open, setOpen] = useState(false);

  return (
    <section id="letter" className="relative section-pad" style={{ zIndex: 1 }}>
      <div className="max-w-xl mx-auto px-4">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-pink-400/70 text-xs tracking-widest uppercase mb-3 font-medium">A note from the heart</p>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Secret Letter
          </h2>
          <div className="section-divider" />
          <p className="text-white/40 text-sm mt-4">Tap the envelope to open it.</p>
        </motion.div>

        {/* Envelope */}
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="relative cursor-none select-none"
            onClick={() => setOpen((v) => !v)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {/* Envelope body */}
            <div
              className="w-72 md:w-80 rounded-2xl overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(255,77,141,0.15), rgba(244,114,182,0.1))',
                border: '1px solid rgba(255,77,141,0.3)',
                boxShadow: open ? '0 0 40px rgba(255,77,141,0.25)' : '0 0 20px rgba(255,77,141,0.12)',
              }}
            >
              {/* Envelope flap */}
              <motion.div
                animate={open ? { rotateX: -180, originY: 0 } : { rotateX: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'top' }}
                className="relative"
              >
                <svg viewBox="0 0 320 100" className="w-full" style={{ display: 'block' }}>
                  <defs>
                    <linearGradient id="flapGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FF4D8D" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#F472B6" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                  <polygon points="0,0 160,90 320,0" fill="url(#flapGrad)" />
                  <polygon points="0,0 160,90 320,0 320,0 0,0" fill="none" stroke="rgba(255,77,141,0.4)" strokeWidth="1" />
                </svg>
              </motion.div>

              {/* Envelope middle — big emoji */}
              <div className="px-8 py-6 flex flex-col items-center gap-2">
                <motion.span
                  className="text-5xl"
                  animate={open ? { scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] } : {}}
                  transition={{ duration: 0.6 }}
                >
                  {open ? '💌' : '✉️'}
                </motion.span>
                <p className="text-white/50 text-xs mt-1">
                  {open ? 'A letter for you' : 'Click to open'}
                </p>
              </div>

              {/* Bottom fold lines */}
              <svg viewBox="0 0 320 60" className="w-full" style={{ display: 'block', marginTop: -1 }}>
                <polygon points="0,60 160,10 320,60" fill="rgba(255,77,141,0.15)" stroke="rgba(255,77,141,0.3)" strokeWidth="1" />
              </svg>
            </div>
          </motion.div>

          {/* Letter content — slides out from envelope */}
          <AnimatePresence>
            {open && (
              <motion.div
                key="letter"
                initial={{ opacity: 0, y: -20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 glass-strong rounded-2xl p-7 md:p-9 w-72 md:w-80"
              >
                <pre
                  className="text-white/80 text-sm leading-loose whitespace-pre-wrap font-light"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {LETTER}
                </pre>
                <div className="mt-5 w-8 h-0.5 mx-auto rounded" style={{ background: 'linear-gradient(90deg,#FF4D8D,#FFD166)' }} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
