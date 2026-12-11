import { education, certifications } from '../data';
import { Reveal, SectionHead } from './ui';

export default function Education() {
  return (
    <section id="education" className="border-t border-line bg-ink-2 py-24 md:py-36">
      <div className="container-x">
        <SectionHead index="05" label="Education" title="Education & certifications" />

        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="label mb-6 text-lime">Education</p>
            {education.map((e) => (
              <Reveal key={e.id} className="grid gap-1 border-t border-line py-6 sm:grid-cols-[1fr_auto] sm:gap-6">
                <div>
                  <h3 className="font-display text-xl font-semibold">{e.degree}</h3>
                  <p className="mt-1 text-sm text-muted">{e.institution}</p>
                  <p className="label mt-2">{e.location}</p>
                </div>
                <p className="label sm:text-right">{e.honors}</p>
              </Reveal>
            ))}
            <div className="border-t border-line" />
          </div>

          <div>
            <p className="label mb-6 text-lime">Certifications</p>
            {certifications.map((c) => (
              <Reveal key={c.id} className="grid gap-1 border-t border-line py-6 sm:grid-cols-[1fr_auto] sm:gap-6">
                <h3 className="font-display text-xl font-semibold">{c.name}</h3>
                <p className="label sm:text-right">{c.year}</p>
              </Reveal>
            ))}
            <div className="border-t border-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
