import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "@/lib/motion";
import { Section } from "@/components/layout/Section/Section";
import { OutlineHeading } from "@/components/motion/OutlineHeading/OutlineHeading";
import { ScrollWords } from "@/components/motion/ScrollWords/ScrollWords";
import { CountUp } from "@/components/motion/CountUp/CountUp";
import { useProfile } from "@/contexts";
import styles from "./AboutSection.module.css";

const DEFAULT_STATS = [
  { value: 5, suffix: "+", label: "Years building" },
  { value: 20, suffix: "+", label: "Projects shipped" },
  { value: 3, suffix: "", label: "Countries worked" },
  { value: 8, suffix: "+", label: "Stacks in practice" },
];

/** Floating phone shots around the heading — each drifts at its own speed */
const OBJECTS = [
  {
    cls: "objA",
    from: 70,
    to: -70,
    rot: -8,
  },
  {
    cls: "objB",
    from: -40,
    to: 90,
    rot: 9,
  },
  {
    cls: "objC",
    from: 90,
    to: -50,
    rot: 6,
  },
  {
    cls: "objD",
    from: -60,
    to: 60,
    rot: -10,
  },
] as const;

const Floating: React.FC<{
  progress: MotionValue<number>;
  src: string;
  className: string;
  from: number;
  to: number;
  rot: number;
  reduce: boolean;
}> = ({ progress, src, className, from, to, rot, reduce }) => {
  const y = useTransform(progress, [0, 1], [from, to]);
  const rotate = useTransform(progress, [0, 1], [rot, -rot]);
  return (
    <motion.div
      className={`${styles.obj} ${className}`}
      style={reduce ? undefined : { y, rotate }}
      aria-hidden="true"
    >
      <img src={src} alt="" loading="lazy" />
    </motion.div>
  );
};

export const AboutSection: React.FC = () => {
  const { profile } = useProfile();
  const reduce = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  // Real mobile screenshots of the shipped sites, one per floating slot
  const shots = (profile?.projects ?? [])
    .map((p) => p.mobileImageUrl)
    .filter((u): u is string => !!u);

  const bio =
    profile?.bio ??
    "I build across backend, mobile and web — from high-scale connected products to polished interfaces — applying a competitive-programming mindset to design, delivery and outcomes.";

  // Keep the scroll-lit statement to a readable length (first sentences)
  const statement = (bio.match(/[^.!?]+[.!?]+/g) ?? [bio])
    .reduce<string[]>(
      (acc, sent) =>
        acc.join("").length + sent.length <= 220 || acc.length === 0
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

  return (
    <Section id="about">
      <div ref={stageRef} className={styles.stage}>
        {OBJECTS.map(
          (o, i) =>
            shots[i] && (
              <Floating
                key={o.cls}
                progress={scrollYProgress}
                src={shots[i]}
                className={styles[o.cls]}
                from={o.from}
                to={o.to}
                rot={o.rot}
                reduce={reduce}
              />
            ),
        )}

        <div className={styles.center}>
          <OutlineHeading>About me</OutlineHeading>
          <ScrollWords text={statement} className={styles.statement} />
          <figure className={styles.who}>
            <img
              src={profile?.avatarUrl ?? "/images/ricky-chen-portrait.png"}
              alt={`Portrait of ${profile?.name ?? "Ricky Chen"}`}
              loading="lazy"
              width={96}
              height={96}
            />
            <figcaption>
              <strong>{profile?.name ?? "Ricky Chen"}</strong>
              <span>{profile?.location ?? "Sydney, Australia"}</span>
            </figcaption>
          </figure>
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
    </Section>
  );
};
