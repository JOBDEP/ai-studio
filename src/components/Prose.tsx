export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <article className="max-w-3xl mx-auto px-5 -mt-10 pb-10">
      <div className="rounded-3xl bg-white shadow-card p-6 md:p-10 space-y-5 text-[17px] leading-relaxed [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2]:pt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_a]:text-brand [&_a]:font-bold [&_a]:underline">
        {children}
      </div>
    </article>
  );
}
