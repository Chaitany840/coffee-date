import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative py-8 text-center"
      style={{ zIndex: 1 }}
    >
      <div className="w-16 h-px mx-auto mb-6" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,77,141,0.4), transparent)' }} />
      <p className="text-white/20 text-xs tracking-widest">
        Made with ❤️ · Just for you
      </p>
    </motion.footer>
  );
}
