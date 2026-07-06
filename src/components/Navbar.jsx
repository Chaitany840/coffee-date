import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Story',    href: '#story'    },
  { label: 'About You', href: '#reasons' },
  { label: 'Questions', href: '#questions' },
  { label: 'Letter',   href: '#letter'   },
  { label: 'Proposal', href: '#proposal' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 3.4, duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl rounded-2xl px-5 py-3 flex items-center justify-between transition-all duration-500 ${scrolled ? 'glass-strong' : 'glass'}`}
    >
      {/* Logo */}
      <a
        href="#hero"
        onClick={(e) => { e.preventDefault(); handleLink('#hero'); }}
        className="text-sm font-semibold gradient-text tracking-widest uppercase"
      >
        ☕ Coffee Date
      </a>

      {/* Desktop links */}
      <ul className="hidden md:flex items-center gap-6">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <button
              onClick={() => handleLink(link.href)}
              className="text-white/60 hover:text-pink-400 text-sm transition-colors duration-200 cursor-none"
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 cursor-none"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Toggle menu"
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="block h-0.5 w-5 bg-pink-400 rounded"
            animate={menuOpen
              ? i === 1 ? { opacity: 0 }
              : i === 0 ? { rotate: 45, y: 8 }
              : { rotate: -45, y: -8 }
              : { rotate: 0, y: 0, opacity: 1 }
            }
            transition={{ duration: 0.2 }}
          />
        ))}
      </button>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 left-0 right-0 glass-strong rounded-2xl p-4 flex flex-col gap-3"
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleLink(link.href)}
                  className="w-full text-left text-white/80 hover:text-pink-400 text-sm py-2 px-3 rounded-xl hover:bg-white/5 transition-all cursor-none"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
