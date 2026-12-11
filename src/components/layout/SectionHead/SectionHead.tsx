import React from "react";
import { RevealWords } from "@/components/motion/RevealWords/RevealWords";
import styles from "./SectionHead.module.css";

interface SectionHeadProps {
  title: React.ReactNode;
  aside?: React.ReactNode;
}

/** Large heading on the left, short note on the right */
export const SectionHead: React.FC<SectionHeadProps> = ({ title, aside }) => (
  <div className={styles.head}>
    <h2 className={styles.title}>
      <RevealWords>{title}</RevealWords>
    </h2>
    {aside && <p className={styles.aside}>{aside}</p>}
  </div>
);
