import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "@/lib/motion";
import type { Photo } from "@/config/projectMedia";
import styles from "./RevealMedia.module.css";

interface RevealMediaProps {
  photo: Photo;
  /** Plate frame class — controls aspect / height from the parent */
  frameClassName?: string;
  /** Parallax travel in % of the frame (0 disables) */
  parallax?: number;
  /** Load eagerly (above the fold) */
  priority?: boolean;
  delay?: number;
}

/**
 * Photo that rises in just before it is on screen, then drifts with a
 * scroll-linked parallax.
 */
export const RevealMedia: React.FC<RevealMediaProps> = ({
  photo,
  frameClassName,
  parallax = 12,
  priority = false,
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${parallax / 2}%`, `${parallax / 2}%`],
  );

  return (
    <motion.div
      ref={ref}
      className={[styles.frame, frameClassName].filter(Boolean).join(" ")}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 120px 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      <motion.div
        className={styles.parallax}
        style={
          reduce || !parallax
            ? undefined
            : { y, top: `-${parallax / 2}%`, bottom: `-${parallax / 2}%` }
        }
      >
        <img
          className={styles.asset}
          src={photo.src}
          alt={photo.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </motion.div>
    </motion.div>
  );
};
