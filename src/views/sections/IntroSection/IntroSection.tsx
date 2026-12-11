import React from "react";
import { Section } from "@/components/layout/Section/Section";
import { ScrollWords } from "@/components/motion/ScrollWords/ScrollWords";
import { useProfile } from "@/contexts";
import styles from "./IntroSection.module.css";

const STATEMENT =
  "Software is the first meeting most people have with your product. I make sure it goes well — fast, clear and built to last.";

const COLUMNS = [
  {
    title: "What I do",
    text: "AI products and full-stack platforms, designed from a blank page and built end to end: LLM chatbots, web apps, mobile and the APIs behind them.",
  },
  {
    title: "Where I've worked",
    text: "Samsung R&D on SmartThings TV, startups and small businesses across Australia and Indonesia, and now Decode Capital in Sydney.",
  },
  {
    title: "What you get",
    text: "Code that loads fast, reads clearly and is tested, documented and easy for the next engineer to pick up.",
  },
] as const;

/** Statement, live-tech pills (counted from the real project list) and 3 columns */
export const IntroSection: React.FC = () => {
  const { profile } = useProfile();

  const counts = new Map<string, number>();
  for (const p of profile?.projects ?? []) {
    for (const t of p.technologies) counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  const pills = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 7);

  return (
    <Section id="intro">
      <ScrollWords as="h2" text={STATEMENT} className={styles.statement} />

      {pills.length > 0 && (
        <ul className={styles.pills} aria-label="Technologies in use">
          {pills.map(([name, n]) => (
            <li key={name}>
              <b>{name}</b>
              <span>{n} live</span>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.cols}>
        {COLUMNS.map((c) => (
          <div key={c.title} className={styles.col}>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};
