import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data';
import { Reveal, SectionHead, Tilt } from './ui';

function Lightbox({ project, start, onClose }) {
  const [i, setI] = useState(start);
  const n = project.images.length;
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setI((x) => (x + 1) % n);
      if (e.key === 'ArrowLeft') setI((x) => (x - 1 + n) % n);
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
  }, [n, onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4"
      onClick={onClose}
    >
      <button ref={closeRef} onClick={onClose} aria-label="Close" className="absolute right-5 top-5 rounded-full border border-line p-2 hover:border-lime hover:text-lime">
        <X className="h-5 w-5" />
      </button>
      <div className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <img src={project.images[i]} alt={`${project.title} — ${i + 1} of ${n}`} className="max-h-[80vh] rounded-lg object-contain" />
        <p className="label mt-4 text-center">{project.title} · {i + 1} / {n}</p>
      </div>
      {n > 1 && (
        <>
          <button onClick={(e) => { e.stopPropagation(); setI((x) => (x - 1 + n) % n); }} aria-label="Previous image" className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-line p-2 hover:border-lime hover:text-lime"><ChevronLeft className="h-5 w-5" /></button>
          <button onClick={(e) => { e.stopPropagation(); setI((x) => (x + 1) % n); }} aria-label="Next image" className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-line p-2 hover:border-lime hover:text-lime"><ChevronRight className="h-5 w-5" /></button>
        </>
      )}
    </motion.div>
  );
}

function ProjectCard({ p, index, onOpen }) {
  const flip = index % 2 === 1;
  return (
    <Reveal className="grid gap-8 border-t border-line py-12 lg:grid-cols-12 lg:gap-12">
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <Tilt>
        <button
          onClick={() => onOpen(p, 0)}
          aria-label={`Open gallery for ${p.title}`}
          className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-line transition-colors duration-300 hover:border-lime"
        >
          <img src={p.image} alt={p.title} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-ink/80 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5 text-lime" />
          </span>
        </button>
        </Tilt>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {p.images.map((src, i) => (
            <button
              key={src}
              onClick={() => onOpen(p, i)}
              aria-label={`View image ${i + 1} of ${p.title}`}
              className="group overflow-hidden rounded-lg border border-line transition-colors hover:border-lime"
            >
              <img src={src} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-100" />
            </button>
          ))}
        </div>
      </div>

      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <p className="label flex items-center gap-3">
          <span className="text-lime">{String(index + 1).padStart(2, '0')}</span>
          {p.category} · {p.location}
        </p>
        <h3 className="display mt-4 text-[clamp(1.75rem,3.4vw,2.9rem)] !leading-[1.02]">{p.title}</h3>

        <ul className="mt-6 space-y-2.5">
          {p.responsibilities.map((r, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
              <span className="mt-2 h-px w-3 shrink-0 bg-lime" />{r}
            </li>
          ))}
        </ul>

        <dl className="mt-7 grid grid-cols-3 border-t border-line pt-5">
          {[['Scale', p.scale], ['Duration', p.specs.duration], ['Type', p.specs.budget]].map(([k, v]) => (
            <div key={k}>
              <dt className="label">{k}</dt>
              <dd className="mt-1 text-sm">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-xs text-muted"><span className="label mr-2">Materials</span>{p.specs.materials}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {p.tools.map((t) => (
            <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-fg">{t}</span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const [box, setBox] = useState(null);
  const close = () => setBox(null);

  return (
    <section id="projects" className="border-t border-line py-24 md:py-36">
      <div className="container-x">
        <SectionHead index="04" label="Projects" title="Selected works">
          Architectural visualizations, civil drafting work and site management projects across Kerala.
        </SectionHead>

        <div>
          {projects.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} onOpen={(proj, start) => setBox({ proj, start })} />
          ))}
          <div className="border-t border-line" />
        </div>

        <Reveal className="mt-12 flex justify-center">
          <a href="/plan.pdf" download="Sharath_Kumar_Project_Plans.pdf" className="btn-primary">
            <Download className="h-4 w-4" /> Download Project Plans (PDF)
          </a>
        </Reveal>
      </div>

      <AnimatePresence>
        {box && <Lightbox project={box.proj} start={box.start} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
