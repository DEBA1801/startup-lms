import type { SolutionContent } from "@/app/content/home";

type SolutionSectionProps = {
  content: SolutionContent;
};

export function SolutionSection({ content }: SolutionSectionProps) {
  return (
    <section className="section-reveal mx-auto max-w-5xl px-6 pt-16 md:pt-20">
      <h2 className="headline-balance max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
        {content.headline}
      </h2>

      <p className="copy-balance mt-8 max-w-4xl text-lg leading-relaxed text-[var(--muted)] md:text-xl">
        {content.intro}
      </p>

      <ul className="mt-9 space-y-3">
        {content.focusPoints.map((point) => (
          <li key={point} className="rounded-2xl bg-white/88 px-5 py-4 text-base text-[var(--foreground)] ring-1 ring-black/5 md:text-lg">
            {point}
          </li>
        ))}
      </ul>

      <p className="mt-8 text-lg font-medium md:text-xl">{content.closing}</p>
    </section>
  );
}
