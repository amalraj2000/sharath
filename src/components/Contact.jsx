import { useState } from 'react';
import { personalInfo, whatsappUrl } from '../data';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Reveal, Magnetic } from './ui';

const field =
  'w-full border-b border-line bg-transparent py-3 text-fg placeholder:text-muted/60 transition-colors focus:border-lime focus:outline-none';

export default function Contact() {
  const { email, phone, location, linkedin } = personalInfo.contact;
  const [sent, setSent] = useState(false);

  // The original form had no backend; submitting now opens the visitor's mail client addressed to Sharath.
  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(f.get('subject') || 'Project Inquiry')}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="border-t border-line bg-ink-2 py-24 md:py-36">
      <div className="container-x">
        <Reveal className="label mb-6 flex items-center gap-4">
          <span className="text-lime">06</span><span className="h-px w-10 bg-line" /><span>Contact</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display text-[clamp(2.75rem,9vw,8.5rem)]">
            Let's build something <span className="text-lime">meaningful.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 max-w-xl leading-relaxed text-muted">
          Open to discussing architectural design projects, 3D visualization work, site management roles, or civil engineering opportunities in Kerala and beyond.
        </Reveal>
        <Reveal delay={0.15} className="mt-8">
          <div className="flex flex-wrap gap-3">
            <Magnetic><a href={`mailto:${email}`} className="btn-primary">Say hello <ArrowUpRight className="h-4 w-4" /></a></Magnetic>
            <Magnetic><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-ghost !border-[#25D366] !text-[#25D366] hover:!bg-[#25D366] hover:!text-ink"><MessageCircle className="h-4 w-4" /> Chat on WhatsApp</a></Magnetic>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            {[
              ['Email', email, `mailto:${email}`],
              ['Phone / WhatsApp', phone, whatsappUrl()],
              ['LinkedIn', linkedin, `https://${linkedin}`],
              ['Location', location, null],
            ].map(([k, v, href]) => (
              <div key={k} className="border-t border-line py-5">
                <p className="label">{k}</p>
                {href ? (
                  <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="mt-1 inline-block break-all text-lg transition-colors hover:text-lime">{v}</a>
                ) : (
                  <p className="mt-1 text-lg">{v}</p>
                )}
              </div>
            ))}
            <div className="border-t border-line" />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form onSubmit={onSubmit} className="space-y-8">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="label">Full Name</label>
                  <input id="name" name="name" required className={field} placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="label">Email Address</label>
                  <input id="email" name="email" type="email" required className={field} placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="label">Subject</label>
                <input id="subject" name="subject" className={field} placeholder="Project Inquiry" />
              </div>
              <div>
                <label htmlFor="message" className="label">Message</label>
                <textarea id="message" name="message" rows="4" required className={`${field} resize-none`} placeholder="How can I help you?" />
              </div>
              <div className="flex items-center gap-4">
                <button type="submit" className="btn-primary">Send Message <ArrowUpRight className="h-4 w-4" /></button>
                {sent && <p role="status" className="text-sm text-muted">Opening your email app…</p>}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
