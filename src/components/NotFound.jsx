import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const BLOCKS = [
  // "404" built from bricks: digit offsets
  ['4', 0], ['0', 1], ['4', 2],
];

function Crane() {
  return (
    <svg viewBox="0 0 520 360" className="w-full max-w-2xl" role="img" aria-label="Construction crane lifting a sign">
      {/* ground */}
      <line x1="10" y1="340" x2="510" y2="340" stroke="#292929" strokeWidth="3" />
      {/* tower (lattice) */}
      <g stroke="#F5F5F5" strokeWidth="3" fill="none">
        <path d="M110 340 V70 M150 340 V70" />
        {[...Array(9)].map((_, i) => {
          const y = 340 - i * 30;
          return <path key={i} d={i % 2 ? `M110 ${y} L150 ${y - 30}` : `M150 ${y} L110 ${y - 30}`} />;
        })}
      </g>
      {/* slewing top: jib swings gently */}
      <motion.g
        style={{ originX: '130px', originY: '70px' }}
        animate={{ rotate: [-1.2, 1.2, -1.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <g stroke="#F5F5F5" strokeWidth="3" fill="none">
          <path d="M130 70 L130 30 M130 30 L40 70 M130 30 L470 70" />
          <path d="M40 70 H470" />
          <path d="M130 30 L300 70 M130 30 L400 70" strokeWidth="1.5" />
        </g>
        {/* counterweight */}
        <rect x="28" y="70" width="44" height="30" fill="#C8FF00" />
        {/* cab */}
        <rect x="136" y="72" width="26" height="22" fill="#171717" stroke="#F5F5F5" strokeWidth="2" />
        {/* trolley + cable + hook + sign swinging */}
        <motion.g
          style={{ originX: '380px', originY: '72px' }}
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="370" y="68" width="20" height="8" fill="#F5F5F5" />
          <motion.line
            x1="380" y1="76" x2="380" y2="170" stroke="#A3A3A3" strokeWidth="2"
            animate={{ y2: [170, 200, 170] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.g animate={{ y: [0, 30, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
            <path d="M380 170 q-10 6 -6 14 q6 6 12 0" stroke="#C8FF00" strokeWidth="3" fill="none" />
            {/* sign hanging on two cables */}
            <path d="M380 184 L330 214 M380 184 L430 214" stroke="#A3A3A3" strokeWidth="1.5" />
            <rect x="318" y="214" width="124" height="46" rx="4" fill="#C8FF00" />
            <text x="380" y="245" textAnchor="middle" fontFamily="Space Grotesk, Arial Black, sans-serif" fontWeight="800" fontSize="17" fill="#0A0A0A">UNDER BUILD</text>
          </motion.g>
        </motion.g>
      </motion.g>
      {/* stacked bricks on ground */}
      {[0, 1, 2].map((r) => (
        <g key={r}>
          {[...Array(3 - r)].map((_, c) => (
            <motion.rect
              key={c}
              x={240 + c * 34 + r * 17} y={322 - r * 18} width="32" height="16" fill="#171717" stroke="#F5F5F5" strokeWidth="1.5"
              initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + r * 0.2 + c * 0.1, type: 'spring' }}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-ink text-fg">
      <div aria-hidden className="tape h-4 w-full" />

      <main className="container-x flex flex-1 flex-col items-center justify-center gap-6 py-12 text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="label flex items-center gap-3">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" /> Error 404 · Site closed
        </motion.p>

        <div className="flex items-end gap-2 sm:gap-4" aria-label="404">
          {BLOCKS.map(([d, i]) => (
            <motion.span
              key={i}
              initial={{ y: -300, opacity: 0, rotate: -8 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 11, delay: 0.15 + i * 0.18 }}
              className={`display text-[clamp(6rem,24vw,16rem)] ${d === '0' ? 'text-lime' : 'text-fg'}`}
            >
              {d}
            </motion.span>
          ))}
        </div>

        <Crane />

        <h1 className="display text-[clamp(1.6rem,4vw,3rem)]">This page is still under construction</h1>
        <p className="max-w-md text-muted">
          The blueprint for this page doesn't exist. The crane is busy — head back to the main site.
        </p>
        <a href="/" className="btn-primary">
          <ArrowLeft className="h-4 w-4" /> Back to site
        </a>
      </main>

      <div aria-hidden className="tape h-4 w-full" />
    </div>
  );
}
