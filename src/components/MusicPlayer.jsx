import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Floating music play/pause button (bottom-left corner).
 * Audio only starts after the first user interaction to comply with
 * browser autoplay policies.
 *
 * Replace the `src` prop with a real audio file path to add music.
 * e.g. place a file at public/music.mp3 and use src="/music.mp3"
 */
export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [canPlay, setCanPlay] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.35;

    const onCanPlay = () => setCanPlay(true);
    audio.addEventListener('canplaythrough', onCanPlay);
    return () => audio.removeEventListener('canplaythrough', onCanPlay);
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  /* Visualiser bars — purely decorative */
  const bars = [4, 8, 6, 10, 7, 5, 9];

  return (
    <>
      {/* Hidden audio element — swap src when you have a file */}
      <audio ref={audioRef} loop preload="auto">
        {/* <source src="/music.mp3" type="audio/mpeg" /> */}
      </audio>

      <motion.button
        onClick={toggle}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 3.8, type: 'spring', stiffness: 140 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title={playing ? 'Pause music' : 'Play music'}
        className="fixed bottom-6 left-5 z-50 w-12 h-12 rounded-full flex items-center justify-center cursor-none"
        style={{
          background: 'linear-gradient(135deg, #FF4D8D, #F472B6)',
          boxShadow: '0 0 20px rgba(255,77,141,0.4)',
        }}
      >
        <AnimatePresence mode="wait">
          {playing ? (
            /* Animated equaliser bars */
            <motion.div
              key="bars"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="flex items-end gap-0.5 h-5"
            >
              {bars.map((h, i) => (
                <motion.span
                  key={i}
                  className="w-0.5 rounded-sm bg-white"
                  animate={{ height: [`${h}px`, `${h + 6}px`, `${h}px`] }}
                  transition={{ duration: 0.5 + i * 0.07, repeat: Infinity, ease: 'easeInOut' }}
                />
              ))}
            </motion.div>
          ) : (
            <motion.span
              key="icon"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="text-white text-base"
            >
              🎵
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
