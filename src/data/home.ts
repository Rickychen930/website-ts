/**
 * Home-page copy that is not part of the résumé data in `profile.ts`.
 * Every figure here must be traceable to `profile.ts`.
 */

export const RESUME_PDF = "/Ricky-Chen-Resume-2026.pdf";
export const CUTOUT_SRC = "/media/studio/ricky-cutout.webp";
export const PORTRAIT_SRC = "/media/studio/ricky-portrait.webp";

export interface WorkFeature {
  readonly projectId: string;
  readonly name: string;
  /** Illustrative Unsplash photo — not a screenshot of the product */
  readonly image: string;
  readonly alt: string;
  readonly stat?: { readonly value: string; readonly label: string };
}

export const WORK_FEATURES: readonly WorkFeature[] = [
  {
    projectId: "project-kobi-assistant",
    name: "Kobi",
    image: "/media/studio/project-kobi-ai.webp",
    alt: "A laptop showing an AI integration screen",
  },
  {
    projectId: "project-jb-it",
    name: "JB IT Services",
    image: "/media/studio/project-jbit-support.webp",
    alt: "A technician installing a part inside a computer",
  },
  {
    projectId: "project-architech",
    name: "Web Architech",
    image: "/media/studio/project-architech.webp",
    alt: "A design studio desk with website layouts on two screens",
    stat: { value: "21+", label: "case studies indexed" },
  },
  {
    projectId: "project-1",
    name: "giftforyou.idn",
    image: "/media/studio/project-giftforyou.webp",
    alt: "A florist holding a fresh bouquet",
  },
  {
    projectId: "project-memora",
    name: "Memora",
    image: "/media/studio/project-memora.webp",
    alt: "A wedding guest photographing the couple on a phone",
  },
  {
    projectId: "project-2",
    name: "SmartThings TV",
    image: "/media/studio/project-smartthings.webp",
    alt: "A smart TV showing apps in a living room",
    stat: { value: "300+", label: "production commits in 2024" },
  },
  {
    projectId: "project-daily-mate",
    name: "DailyMate",
    image: "/media/studio/project-dailymate.webp",
    alt: "A notebook, phone and coffee on a desk",
    stat: { value: "4", label: "languages shipped" },
  },
];

export interface Service {
  readonly title: string;
  readonly text: string;
  readonly tools: readonly string[];
  readonly image: string;
}

export const SERVICES: readonly Service[] = [
  {
    title: "AI & LLM apps",
    text: "Chatbots, summarisation and workflows with guardrails and validated output.",
    tools: ["Claude", "Prompt engineering", "n8n", "ElevenLabs"],
    image: "/media/studio/service-ai.webp",
  },
  {
    title: "Full-stack web",
    text: "Fast, accessible sites and platforms built end to end, from schema to screen.",
    tools: ["React", "TypeScript", "Node.js", "Express"],
    image: "/media/studio/service-web.webp",
  },
  {
    title: "Mobile apps",
    text: "iOS and cross-platform apps, from research and prototype to release.",
    tools: ["Swift", "SwiftUI", "React Native"],
    image: "/media/studio/service-mobile.webp",
  },
  {
    title: "APIs & data",
    text: "REST APIs, authentication and data models that stay clear as you grow.",
    tools: ["MongoDB", "SQL", "REST", "JWT"],
    image: "/media/studio/service-api.webp",
  },
  {
    title: "Care & support",
    text: "Deployment, performance, SEO and fixes after launch.",
    tools: ["Docker", "Nginx", "GitHub Actions"],
    image: "/media/studio/service-care.webp",
  },
];

export interface ProcessStep {
  readonly title: string;
  readonly text: string;
  readonly image?: string;
  readonly tone: "photo" | "ink" | "paper";
}

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    title: "Discover",
    text: "Goals, users and constraints written down before any code.",
    image: "/media/studio/process-discover.webp",
    tone: "photo",
  },
  {
    title: "Design",
    text: "Flows, data model and every screen state, reviewed with you.",
    image: "/media/studio/process-design.webp",
    tone: "ink",
  },
  {
    title: "Build",
    text: "Typed, tested, reviewed code in small releases you can try.",
    tone: "paper",
  },
  {
    title: "Launch & grow",
    text: "A calm release, then monitoring, updates and support.",
    image: "/media/studio/process-launch.webp",
    tone: "photo",
  },
];

export interface Faq {
  readonly question: string;
  readonly answer: string;
}

export const FAQS: readonly Faq[] = [
  {
    question: "Are you open to work?",
    answer:
      "Yes: software engineering, AI and full-stack roles, plus freelance projects.",
  },
  {
    question: "Do you need visa sponsorship?",
    answer:
      "No. I hold a student visa with work rights until July 2027, then move to a Temporary Graduate visa (subclass 485) with full work rights.",
  },
  {
    question: "Where are you based, and do you work remotely?",
    answer:
      "Sydney, Australia. I'm open to on-site, hybrid or remote, including teams overseas.",
  },
  {
    question: "What do you mostly build with?",
    answer: "Python, TypeScript, React, Node.js, SQL and MongoDB.",
  },
  {
    question: "Can you add AI to an existing product?",
    answer:
      "Yes. LLM chat, summarisation, voice and automation can sit behind your current API, with validation, rate limits and a fallback.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send a few lines about the role or project. I'll reply by email with the next step.",
  },
];

/** Marquee ribbon: the stack I ship with */
export const STACK_NAMES = [
  "Python",
  "TypeScript",
  "React",
  "Node.js",
  "LLMs",
  "Prompt engineering",
  "MongoDB",
  "SQL",
  "Docker",
  "REST APIs",
] as const;
