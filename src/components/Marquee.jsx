const items = ['SketchUp', 'Lumion', 'AutoCAD', 'Photoshop', '3D Visualization', 'Site Management', 'QA/QC', 'BOQ Estimation', 'IS Codes', 'NBC'];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div aria-hidden className="marquee overflow-hidden border-y border-line bg-ink-2 py-5">
      <div className="marquee-track flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={i} className="flex items-center font-display text-2xl font-bold uppercase text-fg/80 sm:text-4xl">
                <span className="px-6 sm:px-10">{t}</span>
                <span className="text-lime">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
