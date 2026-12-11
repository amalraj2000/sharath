import { personalInfo } from '../data';

const links = [['About', '#about'], ['Experience', '#experience'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']];

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-wider">{personalInfo.name}</p>
          <p className="label mt-1">{personalInfo.headline}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map(([n, h]) => (
            <a key={n} href={h} className="text-[13px] text-muted transition-colors hover:text-lime">{n}</a>
          ))}
        </nav>
        <p className="text-xs text-muted">&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
