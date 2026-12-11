import React from "react";
import { Link } from "react-router-dom";
import { SectionHead } from "@/components/layout/SectionHead/SectionHead";
import { PillLink } from "@/components/ui/PillLink/PillLink";
import { RESUME_PDF } from "@/data/home";
import { useProfile } from "@/contexts";
import styles from "./ResumeSection.module.css";

const TOOLS = [
  "Python",
  "TypeScript",
  "React",
  "Node.js",
  "MongoDB",
  "SQL",
  "Swift",
  "Docker",
  "Claude",
  "n8n",
];

const year = (date: string) => new Date(date).getFullYear();

interface RowProps {
  kicker: string;
  title: string;
  when: string;
  text?: string;
}

const Row: React.FC<RowProps> = ({ kicker, title, when, text }) => (
  <li className={styles.row}>
    <span className={styles.kicker}>{kicker}</span>
    <div>
      <h4>{title}</h4>
      {text && <p>{text}</p>}
    </div>
    <span className={styles.when}>{when}</span>
  </li>
);

export const ResumeSection: React.FC = () => {
  const { profile } = useProfile();

  return (
    <section id="work" className={styles.section} aria-label="Résumé">
      <SectionHead
        title="My résumé"
        aside="The short version: work, study and tools."
      />
      <div className={styles.layout}>
        <div className={`${styles.card} band-ink`}>
          <span className="label">{profile?.name}</span>
          <p>{profile?.title}, building AI products end to end.</p>
          <div className={styles.actions}>
            <PillLink href={RESUME_PDF} download="Ricky-Chen-Resume.pdf">
              Download CV
            </PillLink>
            <Link to="/resume">View in browser</Link>
          </div>
          <span className="label">PDF · Sydney, Australia</span>
        </div>

        <div>
          <h3 className={styles.group}>Work experience</h3>
          <ul className={styles.rows} aria-label="Work experience">
            {profile?.experiences.map((e) => (
              <Row
                key={e.id}
                kicker={e.isCurrent ? "Now" : "Before"}
                title={`${e.position.split(" / ")[0]}, ${e.company}`}
                when={`${year(e.startDate)} – ${
                  e.endDate ? year(e.endDate) : "present"
                }`}
                text={e.description}
              />
            ))}
          </ul>
          <h3 id="credentials" className={styles.group}>
            Education &amp; certifications
          </h3>
          <ul className={styles.rows} aria-label="Education and certifications">
            {profile?.academics.map((a) => (
              <Row
                key={a.id}
                kicker="Study"
                title={a.degree}
                when={`${year(a.startDate)} – ${
                  a.endDate ? year(a.endDate) : "present"
                }`}
                text={`${a.institution}. ${a.description ?? ""}`}
              />
            ))}
            {profile?.certifications.map((c) => (
              <Row
                key={c.id}
                kicker="Certificate"
                title={c.name}
                when={String(year(c.issueDate))}
                text={c.issuer}
              />
            ))}
          </ul>
          <h3 className={styles.group}>Tools</h3>
          <ul className={styles.tools} aria-label="Tools">
            {TOOLS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
