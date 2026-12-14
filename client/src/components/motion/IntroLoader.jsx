import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function IntroLoader({ name = 'RUCHIT SOLANKI', enabled = true }) {
  const [visible, setVisible] = useState(enabled);
  useEffect(() => {
    if (!enabled) return;
    const t = setTimeout(() => setVisible(false), 1150);
    return () => clearTimeout(t);
  }, [enabled]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }} className="fixed inset-0 z-50 bg-bg flex flex-col items-center justify-center">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="text-center">
            <p className="font-heading text-2xl sm:text-4xl font-bold tracking-[0.2em] text-text">{name.toUpperCase()}</p>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="h-0.5 w-40 mx-auto mt-3 bg-gradient-to-r from-primary to-secondary origin-left" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
