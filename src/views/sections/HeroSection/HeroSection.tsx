import React, { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "@/lib/motion";
import { Button } from "@/components/ui/Button/Button";
import { useProfile } from "@/contexts";
import styles from "./HeroSection.module.css";

const RESUME_PDF = "/Ricky-Chen-Resume-2026.pdf";
const AVATAR = "/logo512.png";
const HIGHLIGHTS = ["Ex-Samsung R&D", "MSc AI · UTS · GPA 6.63/7"];
const POINTS = [
  "LLM apps & agents",
  "Production-grade full-stack",
  "Shipped at Samsung scale",
];

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"
    />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path
      fill="currentColor"
      d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"
    />
  </svg>
);

/**
 * Poster hero: one big dark card — giant name, the cartoon avatar drifting
 * against the pointer, and an inset white panel with the intro and résumé.
 */
export const HeroSection: React.FC = () => {
  const { profile } = useProfile();
  const reduce = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.4 });
  const smy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.4 });
  const avatarX = useTransform(smx, (v) => v * 34);
  const avatarY = useTransform(smy, (v) => v * 20);
  const avatarRot = useTransform(smx, (v) => v * 5);
  const nameX = useTransform(smx, (v) => v * -18);

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  const name = profile?.name ?? "Ricky Chen";
  const first = name.split(" ")[0];
  const role =
    profile?.title || "Software Engineer · AI & Full-Stack Developer";
  const socials = (profile?.contacts ?? []).filter(
    (c) => c.type === "github" || c.type === "linkedin",
  );
  const current = (profile?.experiences ?? [])
    .filter((e) => e.isCurrent)
    .sort((a, b) => b.startDate.localeCompare(a.startDate))[0];
  const highlights = current
    ? [`Now at ${current.company}`, ...HIGHLIGHTS]
    : HIGHLIGHTS;
  const open = profile?.openToOpportunities !== false;

  const still = (v: unknown) => (reduce ? undefined : v);

  return (
    <section
      id="hero"
      className={styles.hero}
      aria-label="Introduction"
      data-section="hero"
    >
      <div className={styles.card}>
        <motion.h1
          className={styles.name}
          aria-label={`${name}. ${role}`}
          style={still({ x: nameX }) as never}
        >
          <span aria-hidden="true">{first}</span>
        </motion.h1>
        <motion.img
          src={AVATAR}
          alt=""
          className={styles.avatar}
          width={512}
          height={512}
          fetchPriority="high"
          style={still({ x: avatarX, y: avatarY, rotate: avatarRot }) as never}
        />

        <div className={styles.bottom}>
          <span className={styles.role}>{role}</span>
          <div className={styles.ctas}>
            <Button as="a" href="#projects" variant="inverse">
              View projects <span aria-hidden="true">→</span>
            </Button>
            <a className={styles.textLink} href="#contact">
              Get in touch
            </a>
          </div>
          <ul className={styles.proof} aria-label="Highlights">
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <aside className={`${styles.panel} band-sand`}>
          <p className={styles.lead}>
            Hi, I’m <em>{first}</em>. I build <em>AI products</em> and fast
            full-stack platforms.
          </p>
          <ul className={styles.points}>
            {POINTS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <div className={styles.cv}>
            <span className={styles.cvLabel}>Résumé</span>
            <div className={styles.cvCard}>
              <strong>{name}</strong>
              <span>{role}</span>
              <a
                className={styles.cvBtn}
                href={RESUME_PDF}
                download="Ricky-Chen-Resume.pdf"
              >
                Download CV
                <span className={styles.cvArrow} aria-hidden="true">
                  ↓
                </span>
              </a>
            </div>
            <span className={styles.cvMeta}>PDF · 2 pages</span>
            <span className={styles.avail}>
              <span className={styles.dot} aria-hidden="true" />
              {open ? "Open to work" : "Based in Sydney"}
              <small>
                {open ? "Sydney · work rights from Jul 2027" : "Australia"}
              </small>
            </span>
            <div className={styles.socials}>
              {socials.map((c) => (
                <a
                  key={c.type}
                  href={c.value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.social}
                  aria-label={c.type === "github" ? "GitHub" : "LinkedIn"}
                  data-magnetic=""
                >
                  {c.type === "github" ? <GitHubIcon /> : <LinkedInIcon />}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
