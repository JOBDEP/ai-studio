export default function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="bg-navy text-white">
      <div className="max-w-6xl mx-auto px-5 pt-12 pb-20">
        {eyebrow && (
          <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-4 max-w-3xl text-3xl md:text-5xl font-extrabold leading-[1.08] tracking-tight">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-lg text-white/75">{children}</div>}
      </div>
    </section>
  );
}
