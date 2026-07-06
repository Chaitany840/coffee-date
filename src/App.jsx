import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/* ─── Global state ───────────────────────────────────────────────────────── */
import { DateProvider } from './context/DateContext';

/* ─── Layout & Global ────────────────────────────────────────────────────── */
import Background     from './components/Background';
import CursorGlow     from './components/CursorGlow';
import ScrollProgress from './components/ScrollProgress';
import LoadingScreen  from './components/LoadingScreen';
import Navbar         from './components/Navbar';
import BackToTop      from './components/BackToTop';
import MusicPlayer    from './components/MusicPlayer';
import Footer         from './components/Footer';

/* ─── Page Sections ──────────────────────────────────────────────────────── */
import Hero        from './components/Hero';
import Story       from './components/Story';
import Reasons     from './components/Reasons';
import Questions   from './components/Questions';
import DateSummary from './components/DateSummary';
import Letter      from './components/Letter';
import Proposal    from './components/Proposal';
import Success     from './components/Success';

/* Smooth viewport-triggered fade-up wrapper */
const SectionFade = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

/* Thin gradient section divider */
const Divider = ({ color = '#FF4D8D' }) => (
  <div
    className="w-full h-px my-4 opacity-20"
    style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
  />
);

export default function App() {
  const [loaded,  setLoaded]  = useState(false);
  const [success, setSuccess] = useState(false);

  return (
    /**
     * DateProvider wraps EVERYTHING so that both Questions (writer)
     * and DateSummary / Success (readers) share the same state tree,
     * even across the loading-screen boundary.
     */
    <DateProvider>
      {/* ── Always-visible globals ─────────────────────────────────────── */}
      <CursorGlow />
      <Background />
      <ScrollProgress />
      <MusicPlayer />
      <BackToTop />

      {/* ── Loading screen ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {!loaded && (
          <LoadingScreen key="loader" onDone={() => setLoaded(true)} />
        )}
      </AnimatePresence>

      {/* ── Main site ──────────────────────────────────────────────────── */}
      <AnimatePresence>
        {loaded && (
          <motion.div
            key="site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            {!success ? (
              <>
                <Navbar />

                <main>
                  {/* 1 · Hero */}
                  <Hero />

                  <Divider color="#FF4D8D" />

                  {/* 2 · Story timeline */}
                  <SectionFade><Story /></SectionFade>

                  <Divider color="#F472B6" />

                  {/* 3 · What I like about you */}
                  <SectionFade><Reasons /></SectionFade>

                  <Divider color="#FFD166" />

                  {/* 4 · Fun questions — writes to DateContext */}
                  <SectionFade><Questions /></SectionFade>

                  <Divider color="#F472B6" />

                  {/* 5 · Summary card — reads from DateContext */}
                  <SectionFade><DateSummary /></SectionFade>

                  <Divider color="#FF4D8D" />

                  {/* 6 · Secret letter */}
                  <SectionFade><Letter /></SectionFade>

                  <Divider color="#FFD166" />

                  {/* 7 · Final proposal */}
                  <Proposal onAccept={() => setSuccess(true)} />
                </main>

                <Footer />
              </>
            ) : (
              /* ── Success screen ──────────────────────────────────────── */
              <Success onBack={() => setSuccess(false)} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </DateProvider>
  );
}
