import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor({ enabled = true }) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useSpring(-100, { stiffness: 320, damping: 28 });
  const y = useSpring(-100, { stiffness: 320, damping: 28 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e) => { setVisible(true); x.set(e.clientX - (hovered ? 20 : 10)); y.set(e.clientY - (hovered ? 20 : 10)); };
    const over = (e) => { setHovered(Boolean(e.target.closest('a, button, [data-cursor="grow"]'))); };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over); };
  }, [enabled, hovered, x, y]);

  if (!enabled || !visible) return null;
  return <motion.div style={{ x, y }} animate={{ width: hovered ? 40 : 20, height: hovered ? 40 : 20 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} className="pointer-events-none fixed top-0 left-0 z-50 rounded-full border-2 border-primary/60 bg-primary/10 backdrop-blur-[1px]" />;
}
