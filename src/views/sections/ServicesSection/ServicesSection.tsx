import React, { useState } from "react";
import { Section } from "@/components/layout/Section/Section";
import { SectionHead } from "@/components/layout/SectionHead/SectionHead";
import { useProfile } from "@/contexts";
import styles from "./ServicesSection.module.css";

const SERVICES = [
  {
    title: "AI applications",
    desc: "LLM chatbots and workflows with guardrails and safe fallbacks.",
    match: "kobi",
  },
  {
    title: "Full-stack platforms",
    desc: "Responsive web apps with clean REST APIs, auth and reusable UI.",
    match: "architech",
  },
  {
    title: "Backend & APIs",
    desc: "Node, Python and MongoDB services built to be tested and observed.",
    match: "daily-mate",
  },
  {
    title: "Mobile & embedded",
    desc: "iOS apps and connected-device software, from SwiftUI to Samsung TV.",
    match: "memora",
  },
  {
    title: "Production engineering",
    desc: "Architecture, code review and CI/CD, the way a large org ships.",
    match: "jb-it",
  },
] as const;

/** Five things I do well — the list drives a sticky preview of real work */
export const ServicesSection: React.FC = () => {
  const { profile } = useProfile();
  const [active, setActive] = useState(0);

  const shots = SERVICES.map((s) => {
    const p =
      (profile?.projects ?? []).find((x) => x.id.includes(s.match)) ??
      (profile?.projects ?? []).find((x) => x.imageUrl);
    return p?.imageUrl;
  });

  return (
    <Section id="services">
      <SectionHead
        title="Five things I do well"
        sub="One engineer from the first call to launch day and after: design, build and support."
      />
      <div className={styles.grid}>
        <ol className={styles.list}>
          {SERVICES.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                className={styles.row}
                data-on={active === i || undefined}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className={styles.num}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.title}>{s.title}</span>
                <span className={styles.desc}>{s.desc}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className={styles.preview} aria-hidden="true">
          {shots.map(
            (src, i) =>
              src && (
                <img
                  key={SERVICES[i].title}
                  src={src}
                  alt=""
                  loading="lazy"
                  data-on={active === i || undefined}
                />
              ),
          )}
          <span className={styles.counter}>
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(SERVICES.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </Section>
  );
};
