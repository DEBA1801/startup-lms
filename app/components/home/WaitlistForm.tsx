"use client";

import type { WaitlistFormContent } from "@/app/content/home";
import { FormEvent, useState } from "react";

type WaitlistFormProps = {
  content: WaitlistFormContent;
};

export function WaitlistForm({ content }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(email);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <p className="rounded-2xl bg-[#e8f3ff] px-4 py-3 text-sm font-medium text-[#00478f]">
        {content.successMessage}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input
        id="waitlist-email"
        type="email"
        placeholder={content.emailPlaceholder}
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="h-12 flex-1 rounded-full border border-[var(--line)] bg-white px-5 text-sm text-[var(--foreground)] outline-none ring-[var(--brand)] transition placeholder:text-[#8e8e93] focus:ring-2"
      />

      <button
        type="submit"
        className="h-12 rounded-full bg-[var(--brand)] px-8 text-sm font-medium text-white transition hover:bg-[var(--brand-hover)]"
      >
        {content.submitLabel}
      </button>
    </form>
  );
}
