import React from "react";
import { Section } from "@/components/layout/Section/Section";
import { SectionHead } from "@/components/layout/SectionHead/SectionHead";
import { ScrollWords } from "@/components/motion/ScrollWords/ScrollWords";
import { CountUp } from "@/components/motion/CountUp/CountUp";
import { useProfile } from "@/contexts";
import styles from "./AboutSection.module.css";

const RESUME_PDF = "/Ricky-Chen-Resume-2026.pdf";

const DEFAULT_STATS = [
  { value: 5, suffix: "+", label: "Years building" },
  { value: 20, suffix: "+", label: "Projects shipped" },
  { value: 3, suffix: "", label: "Countries worked" },
  { value: 8, suffix: "+", label: "Stacks in practice" },
];

const year = (d?: string) => {
  const y = d ? new Date(d).getFullYear() : NaN;
  return Number.isFinite(y) ? String(y) : "";
};

const period = (start: string, end?: string, current?: boolean) => {
  const a = year(start);
  const b = current ? "present" : year(end);
  return a && b && a !== b ? `${a} – ${b}` : a || b;
};

/** Portrait + scroll-lit statement, stats, then a short résumé */
export const AboutSection: React.FC = () => {
  const { profile } = useProfile();
  const name = profile?.name ?? "Ricky Chen";
  const first = name.split(" ")[0];

  const bio =
    profile?.bio ??
    "I build across backend, mobile and web — from high-scale connected products to polished interfaces — applying a competitive-programming mindset to design, delivery and outcomes.";
  // Keep the scroll-lit statement to a readable length (first sentences)
  const statement = (bio.match(/[^.!?]+[.!?]+/g) ?? [bio])
    .reduce<string[]>(
      (acc, sent) =>
        acc.join("").length + sent.length <= 200 || acc.length === 0
          ? [...acc, sent]
          : acc,
      [],
    )
    .join("")
    .trim();

  const numericStats = (profile?.stats ?? [])
    .map((s) => ({
      value: Number(s.value),
      suffix: s.unit ?? "",
      label: s.label,
    }))
    .filter((s) => Number.isFinite(s.value))
    .slice(0, 4);
  const stats = numericStats.length >= 2 ? numericStats : DEFAULT_STATS;

  const jobs = [...(profile?.experiences ?? [])]
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
    .slice(0, 3);
  const study = [...(profile?.academics ?? [])]
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
    .slice(0, 1);
  const tools = (profile?.technicalSkills ?? []).slice(0, 8).map((s) => s.name);

  return (
    <Section id="about">
      <div className={styles.intro}>
        <figure className={styles.portrait}>
          <img
            src={profile?.avatarUrl ?? "/images/ricky-chen-portrait.png"}
            alt={`Portrait of ${name}`}
            loading="lazy"
          />
        </figure>
        <div className={styles.text}>
          <ScrollWords
            as="h2"
            text={`I'm ${first}. ${statement}`}
            className={styles.statement}
          />
          <p className={styles.where}>
            {profile?.location ?? "Sydney, Australia"} · Open to on-site, hybrid
            or remote roles.
          </p>
        </div>
      </div>

      <div className={styles.stats}>
        {stats.map((s) => (
          <CountUp
            key={s.label}
            target={s.value}
            suffix={s.suffix}
            label={s.label}
          />
        ))}
      </div>

      <SectionHead
        title="My résumé"
        sub="The short version: experience, education and tools, on two pages."
      />
      <div className={styles.resume}>
        <div className={styles.cvCard}>
          <span className={styles.cvName}>{name}</span>
          <p>
            Software engineer building AI products and full-stack platforms,
            from LLM chatbots to production web apps.
          </p>
          <a
            className={styles.cvBtn}
            href={RESUME_PDF}
            download="Ricky-Chen-Resume.pdf"
          >
            Download CV
            <span aria-hidden="true">↓</span>
          </a>
          <span className={styles.cvMeta}>PDF · 2 pages · Sydney, AU</span>
        </div>

        <dl className={styles.rows}>
          {jobs.map((j, i) => (
            <div key={j.id} className={styles.row}>
              <dt>{i === 0 && j.isCurrent ? "Now" : "Before"}</dt>
              <dd>
                <strong>
                  {j.position}, {j.company}
                </strong>
                <span>{j.description.split(/(?<=[.!?])\s/)[0]}</span>
              </dd>
              <span className={styles.when}>
                {period(j.startDate, j.endDate, j.isCurrent)}
              </span>
            </div>
          ))}
          {study.map((a) => (
            <div key={a.id} className={styles.row}>
              <dt>Education</dt>
              <dd>
                <strong>
                  {a.degree} in {a.field}
                </strong>
                <span>{a.institution}</span>
              </dd>
              <span className={styles.when}>
                {period(a.startDate, a.endDate)}
              </span>
            </div>
          ))}
          {tools.length > 0 && (
            <div className={styles.row}>
              <dt>Tools</dt>
              <dd className={styles.tools}>
                {tools.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </div>
    </Section>
  );
};
