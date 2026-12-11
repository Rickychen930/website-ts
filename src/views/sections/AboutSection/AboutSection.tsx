import React from "react";
import { FadeUp } from "@/components/motion/FadeUp";
import { useProfile } from "@/contexts";
import { PORTRAIT_SRC } from "@/data/home";
import { RevealWords } from "@/components/motion/RevealWords/RevealWords";
import styles from "./AboutSection.module.css";

export const AboutSection: React.FC = () => {
  const { profile } = useProfile();
  const first = (profile?.name ?? "Ricky Chen").split(" ")[0];
  const paragraphs = (profile?.bio ?? "").split("\n\n").filter(Boolean);

  return (
    <section id="about" className={styles.section} aria-label="About">
      <FadeUp className={styles.photo}>
        <img
          src={PORTRAIT_SRC}
          alt={`${first} at a meeting table`}
          width={1100}
          height={1646}
          loading="lazy"
        />
      </FadeUp>
      <div>
        <h2 className={styles.statement}>
          <RevealWords>
            I&apos;m {first}.{" "}
            <span>I care about the parts nobody sees until they break.</span>
          </RevealWords>
        </h2>
        {paragraphs.map((p) => (
          <p key={p} className={styles.text}>
            {p}
          </p>
        ))}
      </div>
    </section>
  );
};
