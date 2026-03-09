import type { ConversionContent } from "@/app/content/home";
import { WaitlistForm } from "./WaitlistForm";

type WaitlistSectionProps = {
  content: ConversionContent;
};

export function WaitlistSection({ content }: WaitlistSectionProps) {
  return (
    <section id="waitlist" className="section-reveal mx-auto max-w-5xl px-6 pt-16 pb-16 md:pt-20 md:pb-20">
      <div className="rounded-[2rem] bg-white px-7 py-8 ring-1 ring-black/5 md:px-10 md:py-10">
        <h2 className="headline-balance max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
          {content.headline}
        </h2>

        <p className="copy-balance mt-6 max-w-3xl text-lg leading-relaxed text-[var(--muted)] md:text-xl">
          {content.intro}
        </p>

        <ul className="mt-7 space-y-2">
          {content.benefits.map((item) => (
            <li key={item} className="text-base text-[var(--foreground)] md:text-lg">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-9 max-w-xl">
          <WaitlistForm content={content.form} />
        </div>
      </div>
    </section>
  );
}
