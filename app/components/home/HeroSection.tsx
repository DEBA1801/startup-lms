import type { HeroContent } from "@/app/content/home";

type HeroSectionProps = {
  content: HeroContent;
};

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section className="section-reveal mx-auto max-w-6xl px-6 pt-24 text-center md:pt-32">
      <p className="text-sm font-medium tracking-wide text-[var(--muted)]">For Doctors</p>

      <h1 className="headline-balance mx-auto mt-4 max-w-5xl text-5xl font-semibold leading-[1.03] tracking-tight md:text-7xl">
        {content.headline}
      </h1>

      <p className="copy-balance mx-auto mt-9 max-w-3xl text-lg leading-relaxed text-[var(--muted)] md:text-2xl">
        {content.subheadline}
      </p>

      <p className="copy-balance mx-auto mt-7 max-w-2xl text-base font-medium text-[var(--foreground)] md:text-lg">
        {content.supportingLine}
      </p>

      <div className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href={content.primaryCta.href}
          className="rounded-full bg-[var(--brand)] px-8 py-3 text-base font-medium text-white transition hover:bg-[var(--brand-hover)]"
        >
          {content.primaryCta.label}
        </a>
        <a
          href={content.secondaryCta.href}
          className="rounded-full border border-[var(--line)] bg-white px-8 py-3 text-base font-medium text-[var(--foreground)] transition hover:bg-[#fbfbfd]"
        >
          {content.secondaryCta.label}
        </a>
      </div>
    </section>
  );
}
