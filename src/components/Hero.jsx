import { personalInfo, whatsappUrl } from '../data';
import { ArrowDownRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SplitChars, Magnetic, CountUp } from './ui';

const ease = [0.22, 1, 0.36, 1];
const line = (i) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: 0.1 + i * 0.1, ease },
});

export default function Hero() {
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 700], [0, 70]);
  const glowY = useTransform(scrollY, [0, 700], [0, 160]);
  return (
    <section id="hero" className="relative flex min-h-screen items-end overflow-hidden pb-10 pt-28 md:pb-14">
      {/* subtle glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[40rem] w-[40rem] rounded-full opacity-[0.12]"
        style={{ background: 'radial-gradient(circle, #c8ff00 0%, transparent 65%)', y: glowY }}
      />
      <motion.div
        aria-hidden
        animate={{ opacity: [0.04, 0.1, 0.04], scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-52 bottom-0 h-[34rem] w-[34rem] rounded-full"
        style={{ background: 'radial-gradient(circle, #c8ff00 0%, transparent 65%)' }}
      />

      <div className="container-x relative">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p {...line(0)} className="label mb-6 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              {personalInfo.contact.location} · Diploma in Civil Engineering
            </motion.p>

            <h1 aria-label="Sharath Kumar V" className="display text-[clamp(3rem,10.5vw,9.5rem)]">
              <span className="block pb-[0.02em]"><SplitChars text="Sharath" delay={0.2} /></span>
              <span className="block pb-[0.02em]">
                <SplitChars text="Kumar " delay={0.55} />
                <SplitChars text="V" delay={0.9} className="text-lime" />
              </span>
            </h1>

            <motion.p {...line(3)} className="mt-8 font-display text-xl font-medium uppercase tracking-wide text-fg sm:text-2xl">
              {personalInfo.title}
            </motion.p>
            <motion.p {...line(4)} className="mt-4 max-w-2xl leading-relaxed text-muted">
              {personalInfo.summary}
            </motion.p>

            <motion.div {...line(5)} className="mt-9 flex flex-wrap gap-3">
              <Magnetic>
                <a href="#projects" className="btn-primary">
                  View Projects <ArrowDownRight className="h-4 w-4" />
                </a>
              </Magnetic>
              <Magnetic>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-ghost !border-[#25D366] !text-[#25D366] hover:!bg-[#25D366] hover:!text-ink">
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </a>
              </Magnetic>
              <Magnetic>
                <a href={`mailto:${personalInfo.contact.email}`} className="btn-ghost">
                  Email Me <ArrowUpRight className="h-4 w-4" />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.1, delay: 0.4, ease }}
            style={{ y: photoY }}
            className="lg:col-span-4"
          >
            <div className="group relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-line transition-colors hover:border-lime">
              <img
                src={personalInfo.photo}
                alt={personalInfo.name}
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4">
                <p className="label text-fg">Civil Engineering Professional</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.dl {...line(6)} className="mt-12 grid grid-cols-3 border-t border-line pt-6">
          {personalInfo.stats.map((s) => (
            <div key={s.label}>
              <dd className="font-display text-3xl font-bold sm:text-5xl"><CountUp value={s.value} /></dd>
              <dt className="label mt-1">{s.label}</dt>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
