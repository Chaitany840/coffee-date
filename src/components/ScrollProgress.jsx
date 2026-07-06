import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// thin animated bar fixed at the top — fills as you scroll
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX, width: '100%' }}
    />
  );
}
