import { useEffect, useRef, useState } from 'react';
import {
  motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, animate,
} from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// Fade/slide-in on scroll. Reduced motion is handled globally via <MotionConfig reducedMotion="user">.
export function Reveal({ children, delay = 0, className = '', as = 'div', x = 0 }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y: 32, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}

// Each word slides up out of a mask.
export function SplitWords({ text, className = '', delay = 0, as = 'span' }) {
  const Tag = motion[as];
  return (
    <Tag
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ staggerChildren: 0.07, delayChildren: delay }}
      className={className}
    >
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.06em]">
          <motion.span
            variants={{ hidden: { y: '110%' }, show: { y: 0 } }}
            transition={{ duration: 0.7, ease: EASE }}
            className="inline-block"
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

// Each character slides up (used for hero name).
export function SplitChars({ text, delay = 0, className = '' }) {
  return (
    <>
      {[...text].map((c, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom">
          <motion.span
            initial={{ y: '115%', rotate: 8 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.05, ease: EASE }}
            className={`inline-block ${className}`}
          >
            {c === ' ' ? ' ' : c}
          </motion.span>
        </span>
      ))}
    </>
  );
}

export function SectionHead({ index, label, title, children }) {
  return (
    <div className="mb-14 md:mb-20">
      <Reveal className="mb-6 flex items-center gap-4">
        <span className="label text-lime">{index}</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          style={{ originX: 0 }}
          className="h-px w-10 bg-lime"
        />
        <span className="label">{label}</span>
      </Reveal>
      <SplitWords as="h2" text={title} className="display block text-[clamp(2.5rem,7vw,6rem)]" delay={0.05} />
      {children && (
        <Reveal delay={0.2} className="mt-6 max-w-xl text-muted leading-relaxed">{children}</Reveal>
      )}
    </div>
  );
}

// Button/link that gently pulls toward the cursor.
export function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const reduce = useReducedMotion();
  const move = (e) => {
    if (reduce) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => { x.set(0); y.set(0); };
  return (
    <motion.div ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ x, y }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

// 3D tilt toward the pointer.
export function Tilt({ children, max = 6, className = '' }) {
  const ref = useRef(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const reduce = useReducedMotion();
  const move = (e) => {
    if (reduce) return;
    const r = ref.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
  };
  const leave = () => { rx.set(0); ry.set(0); };
  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}>
        {children}
      </motion.div>
    </div>
  );
}

// "3+ Yrs" -> counts the leading number up when scrolled into view.
export function CountUp({ value, className = '' }) {
  const m = /^(\d+)(.*)$/.exec(value);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(m && !reduce ? 0 : m ? +m[1] : 0);
  useEffect(() => {
    if (!m || !inView || reduce) return;
    const c = animate(0, +m[1], { duration: 1.8, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
    // eslint-disable-next-line
  }, [inView]);
  if (!m) return <span className={className}>{value}</span>;
  return <span ref={ref} className={className}>{n}{m[2]}</span>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX, originX: 0 }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-lime"
    />
  );
}
