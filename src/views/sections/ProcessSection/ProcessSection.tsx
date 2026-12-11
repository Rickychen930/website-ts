import React from "react";
import { Section } from "@/components/layout/Section/Section";
import { SectionHead } from "@/components/layout/SectionHead/SectionHead";
import { flowPoster, FLOW_MEDIA } from "@/config/flowMedia";
import styles from "./ProcessSection.module.css";

const STEPS = [
  {
    title: "Discover",
    text: "Clear goals, the users and the constraints, written down before a single line moves.",
    tag: "Step 1",
    tone: "photo",
    img: flowPoster(FLOW_MEDIA.devDesk),
  },
  {
    title: "Design",
    text: "Structure, flows and a component system that keeps every screen and state consistent.",
    tag: "Step 2",
    tone: "ink",
  },
  {
    title: "Build",
    text: "Typed, tested and reviewed code on a stack that fits, with a CI pipeline from day one.",
    tag: "Step 3",
    tone: "paper",
  },
  {
    title: "Ship & grow",
    text: "A calm launch, then monitoring, fixes and iteration so the product keeps improving.",
    tag: "Step 4",
    tone: "photo",
    img: flowPoster(FLOW_MEDIA.serverRack),
  },
] as const;

/** Four step cards: two with photography, one dark, one with a dot grid */
export const ProcessSection: React.FC = () => (
  <Section id="process">
    <SectionHead
      title="From first call to launch"
      sub="A typical build: small, steady steps that keep scope honest and quality high."
    />
    <ol className={styles.grid}>
      {STEPS.map((s, i) => (
        <li key={s.title} className={`${styles.card} ${styles[s.tone]}`}>
          {"img" in s && (
            <img className={styles.bg} src={s.img} alt="" loading="lazy" />
          )}
          <span className={styles.top}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <span>{s.tag}</span>
          </span>
          {s.tone === "paper" && (
            <span className={styles.dots} aria-hidden="true" />
          )}
          <h3 className={styles.title}>{s.title}</h3>
          <p className={styles.text}>{s.text}</p>
        </li>
      ))}
    </ol>
  </Section>
);
