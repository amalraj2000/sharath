import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const INTERACTIVE = 'a, button, input, textarea, [role="button"], [data-cursor]';

// Lime dot + trailing ring; ring grows over interactive elements. Fine pointers only.
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 250, damping: 24, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 250, damping: 24, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add('has-cursor');
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY); setVisible(true);
      setHover(!!e.target.closest?.(INTERACTIVE));
    };
    const leave = () => setVisible(false);
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', dn);
    window.addEventListener('mouseup', up);
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', dn);
      window.removeEventListener('mouseup', up);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div
        aria-hidden
        style={{ x: rx, y: ry, opacity: visible ? 1 : 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[200]"
      >
        <motion.div
          animate={{ scale: hover ? 1.9 : down ? 0.7 : 1, backgroundColor: hover ? 'rgba(200,255,0,0.12)' : 'rgba(200,255,0,0)' }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="-ml-5 -mt-5 h-10 w-10 rounded-full border border-lime"
        />
      </motion.div>
      <motion.div
        aria-hidden
        style={{ x, y, opacity: visible ? 1 : 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[201]"
      >
        <motion.div
          animate={{ scale: hover ? 0.5 : 1 }}
          className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-lime"
        />
      </motion.div>
    </>
  );
}
