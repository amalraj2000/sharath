import { skills, competencies } from '../data';
import { motion } from 'framer-motion';
import { Reveal, SectionHead } from './ui';

const Tag = ({ children, i }) => (
  <motion.span
    initial={{ opacity: 0, scale: 0.7, y: 12 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ type: 'spring', stiffness: 300, damping: 18, delay: i * 0.04 }}
    whileHover={{ y: -3, scale: 1.05 }}
    className="rounded-full border border-line px-3.5 py-1.5 text-[13px] text-fg transition-colors hover:border-lime hover:text-lime"
  >
    {children}
  </motion.span>
);

export default function Skills() {
  const groups = [
    { title: 'Core Software', items: skills.technical.map((s) => s.name) },
    ...competencies
      .filter((c) => c.category !== 'Engineering Software')
      .map((c) => ({ title: c.category, items: c.items })),
    { title: 'Field & Domain', items: skills.domain },
  ];
  // Add remaining software from competencies not already in core
  const core = new Set(groups[0].items);
  const extra = competencies.find((c) => c.category === 'Engineering Software').items.filter((i) => !core.has(i));
  groups[0].items = [...groups[0].items, ...extra];

  return (
    <section id="skills" className="border-t border-line py-24 md:py-36">
      <div className="container-x">
        <SectionHead index="03" label="Skills" title="Tools & expertise" />
        <div>
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.04} className="grid gap-5 border-t border-line py-8 lg:grid-cols-12">
              <p className="label pt-2 lg:col-span-3">{g.title}</p>
              <div className="flex flex-wrap gap-2 lg:col-span-9">
                {g.items.map((it, n) => <Tag key={it} i={n}>{it}</Tag>)}
              </div>
            </Reveal>
          ))}
          <div className="border-t border-line" />
        </div>
      </div>
    </section>
  );
}
