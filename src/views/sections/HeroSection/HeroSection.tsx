import React from "react";
import { PillLink } from "@/components/ui/PillLink/PillLink";
import { CUTOUT_SRC, RESUME_PDF } from "@/data/home";
import { useProfile } from "@/contexts";
import { scrollToSection } from "@/utils/scrollToSection";
import styles from "./HeroSection.module.css";

const POINTS = [
  "LLM features with guardrails",
  "Typed, tested full-stack code",
  "Responsive on every screen",
];

/* Real employers and studio, shown as initials — no invented testimonials */
const BEEN_AT = ["SR", "DC", "JB", "WA"];

const go = (id: string) => (e: React.MouseEvent) => {
  if (scrollToSection(id)) e.preventDefault();
};

/** Framed poster: giant name behind a cut-out portrait, intro card on the right */
export const HeroSection: React.FC = () => {
  const { profile } = useProfile();
  const name = profile?.name ?? "Ricky Chen";
  const first = name.split(" ")[0];
  const role =
    profile?.title ?? "Software Engineer · AI & Full-Stack Developer";

  return (
    <section
      id="hero"
      className={styles.hero}
      aria-label="Introduction"
      data-section="hero"
    >
      <div className={styles.canvas}>
        <div className={styles.stage}>
          <h1 className={styles.name} aria-label={`${name}, ${role}`}>
            <span className={styles.tag} aria-hidden="true">
              &lt;h1&gt;
            </span>
            <span className={styles.word} aria-hidden="true">
              {first}
            </span>
            <span className={styles.tag} aria-hidden="true">
              &lt;/h1&gt;
            </span>
          </h1>
          <img
            src={CUTOUT_SRC}
            alt={`Portrait of ${name}`}
            width={1249}
            height={1600}
            className={styles.figure}
          />
        </div>

        <div className={styles.lead}>
          <p className={styles.role}>{role}</p>
          <div className={styles.ctas}>
            <PillLink variant="light" href="#projects" onClick={go("projects")}>
              View my work
            </PillLink>
            <a
              href="#contact"
              onClick={go("contact")}
              className={styles.textLink}
            >
              Get in touch
            </a>
          </div>
          <div className={styles.proof}>
            <ul aria-hidden="true">
              {BEEN_AT.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <p>
              Samsung R&amp;D, Decode Capital,
              <br />
              JB IT Services, Web Architech
            </p>
          </div>
        </div>

        <aside className={styles.card} aria-label="About Ricky">
          <p className={styles.statement}>
            Hi, I&apos;m <em>{first}</em>. I build{" "}
            <em>AI products and full&#8209;stack platforms</em> for teams and
            founders.
          </p>
          <ul className={styles.points}>
            {POINTS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <div className={styles.resume}>
            <span className="label">Résumé</span>
            <div className={styles.resumeBox}>
              <strong>{name}</strong>
              <span>MSc AI at UTS · ex-Samsung R&amp;D</span>
              <PillLink href={RESUME_PDF} download="Ricky-Chen-Resume.pdf">
                Download CV
              </PillLink>
            </div>
            {profile?.openToOpportunities !== false && (
              <p className={styles.available}>
                <span aria-hidden="true" /> Open to work · Sydney or remote
              </p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
};
