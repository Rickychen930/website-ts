import React, { useState } from "react";
import { Section } from "@/components/layout/Section/Section";
import { SectionHead } from "@/components/layout/SectionHead/SectionHead";
import styles from "./FaqSection.module.css";

const FAQ = [
  {
    q: "Are you open to work?",
    a: "Yes — I'm looking for software engineering roles in Sydney (AI, full-stack or backend), hybrid, on-site or remote. Full work rights from July 2027.",
  },
  {
    q: "What do you specialise in?",
    a: "AI applications (LLM chatbots, prompt engineering, guardrails) and full-stack web with React, TypeScript, Node.js and MongoDB, plus a mobile and embedded background.",
  },
  {
    q: "Have you shipped to production?",
    a: "Yes. At Samsung R&D I shipped features for SmartThings TV used by millions of devices, and I've delivered 20+ live websites and apps for small businesses.",
  },
  {
    q: "How do you work with a team?",
    a: "Small, reviewed pull requests, typed code, tests where logic is critical and clear written updates. I'm comfortable in Agile teams and with remote collaboration.",
  },
  {
    q: "How can I reach you?",
    a: "Email is fastest — the address is in the footer. You can also message me on LinkedIn or ask Kobi, the assistant in the corner, anything about my work.",
  },
] as const;

/** Accessible accordion: one answer open at a time */
export const FaqSection: React.FC = () => {
  const [open, setOpen] = useState(0);

  return (
    <Section id="faq">
      <div className={styles.grid}>
        <SectionHead title="Questions, answered" as="h2" />
        <ul className={styles.list}>
          {FAQ.map((f, i) => (
            <li
              key={f.q}
              className={styles.item}
              data-open={open === i || undefined}
            >
              <h3>
                <button
                  type="button"
                  className={styles.q}
                  aria-expanded={open === i}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  {f.q}
                  <span className={styles.icon} aria-hidden="true" />
                </button>
              </h3>
              <div id={`faq-${i}`} className={styles.panel} role="region">
                <p>{f.a}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};
