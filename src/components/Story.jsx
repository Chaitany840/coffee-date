import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

/* Timeline data — customise the text to your own story */
const TIMELINE = [
  {
    emoji: '✨',
    title: 'The first time we met…',
    body: "I still remember thinking — okay, this person is different. There was something genuinely warm about the way you showed up, and I noticed it right away.",
  },
  {
    emoji: '😊',
    title: 'Every conversation became my favourite part of the day…',
    body: "Somewhere along the way I started looking forward to the little exchanges we'd have. It felt effortless, like talking to someone who just *gets it*.",
  },
  {
    emoji: '🌸',
    title: 'Your smile always brightened my mood…',
    body: "No matter how ordinary the day was, crossing paths with you somehow made everything feel a little lighter. That's a rare thing.",
  },
  {
    emoji: '☕',
    title: 'I kept thinking about getting coffee with you…',
    body: "A quiet café, a good drink, good company. The idea started off as a passing thought and slowly turned into something I genuinely wanted to make happen.",
  },
  {
    emoji: '❤️',
    title: 'Slowly, you became someone very special to me.',
    body: "And so here we are — I figured the best way to ask was to make something that felt as genuine as I do about this.",
  },
];

/* A single animated timeline card */
function TimelineCard({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative flex items-start gap-4 md:gap-8">
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : { scale: 0 }}
        transition={{ delay: 0.1, duration: 0.4, type: 'spring' }}
        className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-lg md:text-xl glow-pink z-10"
        style={{ background: 'linear-gradient(135deg, #FF4D8D, #F472B6)' }}
      >
        {item.emoji}
      </motion.div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: 0.2 + index * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
        className="glass rounded-2xl p-5 md:p-7 flex-1 mb-2"
      >
        <h3
          className="text-white font-semibold mb-2 text-base md:text-lg"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {item.title}
        </h3>
        <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
          {item.body}
        </p>
      </motion.div>
    </div>
  );
}

export default function Story() {
  return (
    <section id="story" className="relative section-pad" style={{ zIndex: 1 }}>
      <div className="max-w-3xl mx-auto px-4">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-pink-400/70 text-xs tracking-widest uppercase mb-3 font-medium">A little journey</p>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our Story
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Vertical line */}
        <div className="relative">
          <div
            className="absolute left-5 md:left-6 top-0 bottom-0 w-0.5 timeline-line opacity-30 rounded-full"
          />

          {/* Timeline items */}
          <div className="flex flex-col gap-10">
            {TIMELINE.map((item, i) => (
              <TimelineCard key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
