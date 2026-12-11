import React from "react";
import { useProfile } from "@/contexts";
import { WORK_RIGHTS } from "@/config/site-defaults";
import { SERVICES } from "@/data/home";
import styles from "./Footer.module.css";

const SITE_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/#work", label: "Experience" },
  { href: "/resume", label: "Résumé" },
  { href: "/#contact", label: "Contact" },
];

export const Footer: React.FC = () => {
  const { profile } = useProfile();
  const socials = (profile?.contacts ?? []).filter((c) =>
    ["github", "linkedin"].includes(c.type),
  );
  const email =
    profile?.contacts?.find((c) => c.type === "email")?.value ??
    "rickychen930@gmail.com";

  return (
    <footer className={`${styles.footer} band-ink`} role="contentinfo">
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.hello}>
            <span className="label">Say hello</span>
            <a href={`mailto:${email}`} className={styles.email}>
              {email}
            </a>
            <p className={styles.text}>
              Sydney, NSW · on-site, hybrid or remote
              <br />
              {WORK_RIGHTS.short}
            </p>
          </div>
          <div className={styles.col}>
            <span className="label">Site</span>
            {SITE_LINKS.map((l) => (
              <a key={l.href} href={l.href} className={styles.link}>
                {l.label}
              </a>
            ))}
          </div>
          <div className={styles.col}>
            <span className="label">Services</span>
            {SERVICES.map((s) => (
              <a key={s.title} href="/#stack" className={styles.link}>
                {s.title}
              </a>
            ))}
          </div>
          <div className={styles.col}>
            <span className="label">Follow</span>
            {socials.map((c) => (
              <a
                key={c.id}
                href={c.value}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {c.label || c.type} ↗
              </a>
            ))}
            <a
              href="/Ricky-Chen-Resume-2026.pdf"
              download="Ricky-Chen-Resume.pdf"
              className={styles.link}
            >
              Download CV
            </a>
          </div>
        </div>

        <p className={styles.wordmark} aria-hidden="true">
          Ricky
        </p>

        <p className={styles.text}>
          I acknowledge the Gadigal people of the Eora Nation, the Traditional
          Custodians of the land on which this work is made, and pay my respects
          to Elders past and present.
        </p>
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Ricky Chen</span>
          <a href="#main-content">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
};
