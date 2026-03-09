import type { CredibilityContent } from "@/app/content/home";

type CredibilitySectionProps = {
  content: CredibilityContent;
};

export function CredibilitySection({ content }: CredibilitySectionProps) {
  return (
    <section className="section-reveal mx-auto max-w-5xl px-6 pt-16 md:pt-20">
      <h2 className="headline-balance max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
        {content.headline}
      </h2>

      <p className="mt-8 text-lg text-[var(--muted)] md:text-xl">{content.intro}</p>

      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {content.points.map((point) => (
          <li key={point} className="rounded-2xl bg-white/88 px-5 py-4 text-base text-[var(--foreground)] ring-1 ring-black/5 md:text-lg">
            {point}
          </li>
        ))}
      </ul>

      <p className="mt-8 text-lg font-medium md:text-xl">{content.closing}</p>
    </section>
  );
}
