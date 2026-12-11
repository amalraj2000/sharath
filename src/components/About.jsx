import { personalInfo, competencies } from '../data';
import { Reveal, SectionHead, CountUp } from './ui';

const achievements = [
  { label: 'Material Delay Reduction', value: '20%' },
  { label: 'Material Waste Saved', value: '12%' },
  { label: 'Team Managed', value: '120+ Labour' },
  { label: 'Project Value', value: '₹45 Cr' },
];

export default function About() {
  return (
    <section id="about" className="border-t border-line py-24 md:py-36">
      <div className="container-x">
        <SectionHead index="01" label="About" title="Blueprint to built reality" />

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="label mb-4">Professional Overview</p>
            <p className="text-lg leading-relaxed text-fg">{personalInfo.about.overview}</p>
            <div className="mt-10 border-t border-line pt-6">
              <p className="label mb-4">My Approach</p>
              <p className="leading-relaxed text-muted">{personalInfo.about.philosophy}</p>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <Reveal className="grid grid-cols-2 border-l border-t border-line">
              {achievements.map((a) => (
                <div key={a.label} className="border-b border-r border-line p-6">
                  <p className="font-display text-3xl font-bold sm:text-4xl"><CountUp value={a.value} /></p>
                  <p className="label mt-2">{a.label}</p>
                </div>
              ))}
            </Reveal>

            <div className="mt-10">
              {competencies.map((c, i) => (
                <Reveal key={c.category} delay={i * 0.05} className="grid gap-3 border-t border-line py-5 sm:grid-cols-[10rem_1fr]">
                  <p className="label pt-1">{c.category}</p>
                  <p className="text-sm leading-relaxed text-fg">{c.items.join('  /  ')}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
