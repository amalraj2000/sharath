import { experience } from '../data';
import { Reveal, SectionHead } from './ui';

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line bg-ink-2 py-24 md:py-36">
      <div className="container-x">
        <SectionHead index="02" label="Experience" title="Where I've worked" />

        <div>
          {experience.map((job) => (
            <Reveal key={job.id} className="grid gap-8 border-t border-line py-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="label flex items-center gap-2">
                  {job.type === 'Current' && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />}
                  {job.period}
                </p>
                <p className="label mt-2">{job.location}</p>
              </div>
              <div className="lg:col-span-8">
                <h3 className="font-display text-2xl font-semibold uppercase sm:text-3xl">{job.role}</h3>
                <p className="mt-1 text-muted">{job.company}</p>
                <ul className="mt-6 space-y-3">
                  {job.responsibilities.map((r, i) => (
                    <li key={i} className="flex gap-4 text-sm leading-relaxed text-muted">
                      <span className="mt-2 h-px w-4 shrink-0 bg-lime" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-line" />
        </div>
      </div>
    </section>
  );
}
