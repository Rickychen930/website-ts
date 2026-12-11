import React from "react";
import { motion } from "@/lib/motion";
import { Section } from "@/components/layout/Section/Section";
import { OutlineHeading } from "@/components/motion/OutlineHeading/OutlineHeading";
import styles from "./ServicesSection.module.css";

const SERVICES = [
  {
    title: "AI applications",
    desc: "Production LLM chatbots and summarisation — structured prompts, validated output, guardrails and a safe fallback.",
    tools: ["Python", "LLM APIs", "Prompt engineering", "TensorFlow"],
  },
  {
    title: "Full-stack platforms",
    desc: "Responsive web apps with clean REST APIs, auth and reusable UI — from first sketch to live deployment.",
    tools: ["React", "TypeScript", "Node.js", "MongoDB"],
  },
  {
    title: "Production engineering",
    desc: "Design to release — architecture, testing, code review and CI/CD, the way a large engineering org ships.",
    tools: ["Git", "CI/CD", "Agile", "SOLID"],
  },
  {
    title: "Mobile & embedded",
    desc: "iOS apps and connected-device software — from Apple Developer Academy to Samsung SmartThings TV.",
    tools: ["Swift", "SwiftUI", "TypeScript", "IoT"],
  },
] as const;

/** Numbered service list on a white band — rows invert on hover */
export const ServicesSection: React.FC = () => (
  <Section id="services" tone="sand">
    <OutlineHeading>What I do</OutlineHeading>
    <ol className={styles.list}>
      {SERVICES.map((s, i) => (
        <motion.li
          key={s.title}
          className={styles.row}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
            delay: i * 0.06,
          }}
        >
          <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
          <div className={styles.main}>
            <h3 className={styles.title}>{s.title}</h3>
            <p className={styles.desc}>{s.desc}</p>
          </div>
          <ul className={styles.tools} aria-label="Tools">
            {s.tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </motion.li>
      ))}
    </ol>
  </Section>
);
