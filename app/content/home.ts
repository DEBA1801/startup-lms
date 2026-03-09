export type HeroContent = {
  headline: string;
  subheadline: string;
  supportingLine: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

export type ProblemContent = {
  headline: string;
  intro: string;
  lines: string[];
  blockers: string[];
  closing: string;
};

export type SolutionContent = {
  headline: string;
  intro: string;
  focusPoints: string[];
  closing: string;
};

export type ProgramDay = {
  label: string;
  detail: string;
};

export type ProgramContent = {
  headline: string;
  intro: string;
  days: ProgramDay[];
  closing: string;
};

export type CredibilityContent = {
  headline: string;
  intro: string;
  points: string[];
  closing: string;
};

export type WaitlistFormContent = {
  emailPlaceholder: string;
  submitLabel: string;
  successMessage: string;
};

export type ConversionContent = {
  headline: string;
  intro: string;
  benefits: string[];
  form: WaitlistFormContent;
};

export const homeContent: {
  hero: HeroContent;
  problem: ProblemContent;
  solution: SolutionContent;
  program: ProgramContent;
  credibility: CredibilityContent;
  conversion: ConversionContent;
} = {
  hero: {
    headline: "Entrepreneurship Beyond Clinical Practice",
    subheadline:
      "A structured learning program helping doctors explore business opportunities, build income beyond medical practice, and validate ideas - without leaving their profession.",
    supportingLine:
      "Start with a 7-day free program designed specifically for doctors.",
    primaryCta: {
      label: "Join Early Access",
      href: "#waitlist",
    },
    secondaryCta: {
      label: "Explore the Program",
      href: "#program",
    },
  },
  problem: {
    headline: "Many Doctors Feel Stuck Between Curiosity and Uncertainty",
    intro:
      "Medicine provides stability and purpose - but many doctors quietly explore opportunities beyond clinical practice.",
    lines: [
      "Some want to build new income streams.",
      "Some want to innovate in healthcare.",
      "Some simply want more control over their time and career.",
    ],
    blockers: [
      "Business education is rarely part of medical training",
      "There is no clear starting point",
      "The risk of leaving medicine feels too high",
    ],
    closing: "As a result, many ideas remain unexplored.",
  },
  solution: {
    headline: "A Practical Introduction to Entrepreneurship for Doctors",
    intro:
      "This program introduces doctors to the fundamentals of entrepreneurship in a structured and practical way.",
    focusPoints: [
      "Understanding different business models available to doctors",
      "Identifying opportunities within and beyond healthcare",
      "Learning how to evaluate and validate business ideas",
      "Exploring entrepreneurship without disrupting clinical work",
    ],
    closing:
      "The goal is not to push doctors out of medicine - but to expand their professional possibilities.",
  },
  program: {
    headline: "Start With a 7-Day Free Program",
    intro:
      "The first part of the program introduces core concepts that help doctors begin thinking like entrepreneurs.",
    days: [
      {
        label: "Day 1-2",
        detail: "Understanding entrepreneurship beyond clinical practice",
      },
      {
        label: "Day 3-4",
        detail:
          "Identifying business opportunities related to healthcare and beyond",
      },
      {
        label: "Day 5-6",
        detail: "Learning how to evaluate and validate an idea",
      },
      {
        label: "Day 7",
        detail:
          "Building a roadmap for exploring entrepreneurship while continuing medical practice",
      },
    ],
    closing:
      "After the free program, advanced modules will explore deeper topics including business models, validation frameworks, and real examples of doctors building companies.",
  },
  credibility: {
    headline:
      "Designed for Doctors Who Are Curious About Building Something Beyond Medicine",
    intro: "This program is designed for doctors who:",
    points: [
      "Are curious about entrepreneurship but unsure where to begin",
      "Want to explore business opportunities responsibly",
      "Are interested in innovation in healthcare",
      "Want to build income streams beyond clinical work",
    ],
    closing: "No prior business experience is required.",
  },
  conversion: {
    headline: "Join the Early Access List",
    intro: "We are currently building the first version of the program.",
    benefits: [
      "Get access to the 7-day free program",
      "Receive early updates",
      "Help shape the program for doctors interested in entrepreneurship",
    ],
    form: {
      emailPlaceholder: "Enter your email",
      submitLabel: "Join the Waitlist",
      successMessage: "Thanks! You are on the waitlist.",
    },
  },
};
