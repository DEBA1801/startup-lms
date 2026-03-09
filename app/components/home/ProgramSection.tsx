import type { ProgramContent } from "@/app/content/home";

type ProgramSectionProps = {
  content: ProgramContent;
};

export function ProgramSection({ content }: ProgramSectionProps) {
  return (
    <section id="program" className="section-reveal mx-auto max-w-5xl px-6 pt-16 md:pt-20">
      <h2 className="headline-balance max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
        {content.headline}
      </h2>

      <p className="copy-balance mt-8 max-w-4xl text-lg leading-relaxed text-[var(--muted)] md:text-xl">
        {content.intro}
      </p>

      <div className="mt-9 space-y-4">
        {content.days.map((day) => (
          <article
            key={day.label}
            className="grid gap-1 rounded-2xl bg-white/88 px-5 py-4 ring-1 ring-black/5 md:grid-cols-[150px_1fr] md:items-start md:gap-5"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              {day.label}
            </p>
            <p className="text-base text-[var(--foreground)] md:text-lg">{day.detail}</p>
          </article>
        ))}
      </div>

      <p className="copy-balance mt-8 text-lg leading-relaxed text-[var(--muted)] md:text-xl">
        {content.closing}
      </p>
    </section>
  );
}
