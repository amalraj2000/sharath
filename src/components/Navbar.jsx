import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ids = [...navLinks.map((l) => l.href.slice(1)), 'contact'];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 200) setActive('');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { obs.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled || isOpen ? 'border-line bg-ink/85 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-3" aria-label="Sharath Kumar V — home">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-lime font-display text-sm font-bold text-ink">S</span>
          <span className="font-display text-sm font-semibold uppercase tracking-wider">Sharath Kumar V</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => {
            const on = active === l.href.slice(1);
            return (
              <a
                key={l.name}
                href={l.href}
                aria-current={on ? 'true' : undefined}
                className={`relative text-[13px] transition-colors hover:text-fg ${on ? 'text-lime' : 'text-muted'}`}
              >
                {l.name}
                {on && <motion.span layoutId="nav-dot" className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-lime" />}
              </a>
            );
          })}
          <a href="#contact" className="rounded-full bg-lime px-5 py-2 text-[13px] font-semibold text-ink transition hover:bg-white">
            Contact
          </a>
        </div>

        <button
          onClick={() => setIsOpen((o) => !o)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-line md:hidden"
          >
            <div className="container-x flex flex-col py-4">
              {[...navLinks, { name: 'Contact', href: '#contact' }].map((l) => (
                <a
                  key={l.name}
                  href={l.href}
                  onClick={() => setIsOpen(false)}
                  className={`border-b border-line py-4 font-display text-2xl font-semibold uppercase ${
                    active === l.href.slice(1) ? 'text-lime' : 'text-fg'
                  }`}
                >
                  {l.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
