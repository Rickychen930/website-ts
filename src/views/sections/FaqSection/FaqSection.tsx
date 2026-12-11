import React from "react";
import { FAQS } from "@/data/home";
import { useProfile } from "@/contexts";
import { scrollToSection } from "@/utils/scrollToSection";
import { RevealWords } from "@/components/motion/RevealWords/RevealWords";
import styles from "./FaqSection.module.css";

export const FaqSection: React.FC = () => {
  const { profile } = useProfile();

  return (
    <section
      id="faq"
      className={`${styles.band} band-ink`}
      aria-label="Questions"
    >
      <div className={styles.section}>
        <div className={styles.side}>
          <h2 className={styles.title}>
            <RevealWords>Questions, answered</RevealWords>
          </h2>
          <div className={styles.note}>
            <img
              src={profile?.avatarUrl}
              loading="lazy"
              alt=""
              width={56}
              height={56}
            />
            <p>
              Still deciding? Send a few lines about the role or project.{" "}
              <a
                href="#contact"
                onClick={(e) => {
                  if (scrollToSection("contact")) e.preventDefault();
                }}
              >
                Write to me
              </a>
            </p>
          </div>
        </div>
        <div className={styles.list}>
          {FAQS.map((f) => (
            <details key={f.question} open>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
