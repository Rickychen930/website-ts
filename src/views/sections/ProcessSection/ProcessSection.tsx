import React from "react";
import { SectionHead } from "@/components/layout/SectionHead/SectionHead";
import { FadeUp } from "@/components/motion/FadeUp";
import { PROCESS_STEPS } from "@/data/home";
import styles from "./ProcessSection.module.css";

/** Dot grid with one thread looping through it */
const Knot: React.FC = () => (
  <svg className={styles.knot} viewBox="0 0 160 120" aria-hidden="true">
    {[20, 50, 80, 110, 140].flatMap((x) =>
      [20, 50, 80].map((y) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" />
      )),
    )}
    <path d="M5 50C20 10 50 10 65 50s45 40 60 0 30-30 30 0-15 40-30 0-45-40-60 0-45 40-60 0z" />
  </svg>
);

export const ProcessSection: React.FC = () => (
  <section id="process" className={styles.section} aria-label="Process">
    <SectionHead
      title="From first call to launch"
      aside="Four steps, with something you can look at after each one."
    />
    <ol className={styles.grid}>
      {PROCESS_STEPS.map((step, i) => (
        <li
          key={step.title}
          className={`${styles.card} ${styles[step.tone]} ${
            step.tone === "ink" ? "band-ink" : ""
          }`}
        >
          {step.image && (
            <img src={step.image} alt="" loading="lazy" decoding="async" />
          )}
          {step.tone === "paper" && <Knot />}
          <span className={styles.num}>{`0${i + 1}`}</span>
          <FadeUp className={styles.text}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </FadeUp>
        </li>
      ))}
    </ol>
  </section>
);
