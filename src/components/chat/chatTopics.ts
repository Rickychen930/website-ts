/** What visitors ask about; drives the topic pills, reply cards and side panel */
export interface ChatTopic {
  readonly id: "projects" | "skills" | "experience" | "contact";
  readonly label: string;
  readonly blurb: string;
  readonly image: string;
  readonly question: string;
  readonly match: RegExp;
}

export const CHAT_TOPICS: readonly ChatTopic[] = [
  {
    id: "projects",
    label: "Projects",
    blurb: "Web, mobile and AI builds.",
    image: "/media/studio/project-architech.webp",
    question: "Show me recent projects",
    match: /\b(projects?|portfolio|built|builds?|case stud\w*)\b/i,
  },
  {
    id: "skills",
    label: "Skills",
    blurb: "The stack behind the work.",
    image: "/media/studio/service-web.webp",
    question: "What is Ricky's tech stack?",
    match: /\b(skills?|stack|tech\w*|languages?|react|python|typescript)\b/i,
  },
  {
    id: "experience",
    label: "Experience",
    blurb: "Where Ricky has worked and studied.",
    image: "/media/studio/ricky-portrait.webp",
    question: "Tell me about his work experience",
    match:
      /\b(experience|work\w* at|jobs?|stud\w+|education|degree|r[eé]sum[eé]|cv)\b/i,
  },
  {
    id: "contact",
    label: "Contact",
    blurb: "Reach Ricky directly.",
    image: "/media/studio/service-mobile.webp",
    question: "How do I contact him?",
    match: /\b(contact|e-?mail|hire|reach|message|available|availability)\b/i,
  },
];

export const findTopic = (text: string): ChatTopic | undefined =>
  CHAT_TOPICS.find((t) => t.match.test(text));
