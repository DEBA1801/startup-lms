import type { ProblemContent } from "@/app/content/home";

type ProblemSectionProps = {
  content: ProblemContent;
};

export function ProblemSection({ content }: ProblemSectionProps) {
  return (
    <section className="section-reveal mx-auto max-w-5xl px-6 pt-16 md:pt-20">
      <h2 className="headline-balance max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
        {content.headline}
      </h2>

      <p className="copy-balance mt-8 max-w-4xl text-lg leading-relaxed text-[var(--muted)] md:text-xl">
        {content.intro}
      </p>

      <div className="mt-8 space-y-2 text-base text-[var(--foreground)] md:text-lg">
        {content.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <p className="mt-10 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
        Yet most doctors never explore entrepreneurship because:
      </p>

      <ul className="mt-4 grid gap-3 md:grid-cols-3">
        {content.blockers.map((item) => (
          <li key={item} className="rounded-2xl bg-white/88 px-5 py-4 text-sm text-[var(--foreground)] ring-1 ring-black/5 md:text-base">
            {item}
          </li>
        ))}
      </ul>

      <p className="mt-8 text-lg font-medium md:text-xl">{content.closing}</p>
    </section>
  );
}
