import React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';

/**
 * Custom cursor — a soft pink glow + small dot that follows the mouse.
 * Hidden on touch devices via CSS.
 */
export default function CursorGlow() {
  const mouse = useMousePosition();

  // Spring-smoothed position for the large glow
  const glowX = useSpring(mouse.x, { stiffness: 80, damping: 20 });
  const glowY = useSpring(mouse.y, { stiffness: 80, damping: 20 });

  return (
    <>
      {/* Large glow blob */}
      <motion.div
        className="cursor-glow"
        style={{ left: mouse.x, top: mouse.y }}
      />
      {/* Precise dot */}
      <div className="cursor-dot" style={{ left: mouse.x, top: mouse.y }} />
    </>
  );
}
