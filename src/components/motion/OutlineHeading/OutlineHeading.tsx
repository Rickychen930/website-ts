import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "@/lib/motion";
import styles from "./OutlineHeading.module.css";

interface OutlineHeadingProps {
  children: string;
  className?: string;
}

/**
 * Giant display heading drawn as an outline that fills solid, bottom to top,
 * as it scrolls into the middle of the viewport. The filled copy is
 * aria-hidden so the heading is announced once.
 */
export const OutlineHeading: React.FC<OutlineHeadingProps> = ({
  children,
  className,
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 88%", "start 38%"],
  });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
  );

  return (
    <h2
      ref={ref}
      className={[styles.outline, className].filter(Boolean).join(" ")}
    >
      <span className={styles.stroke}>{children}</span>
      <motion.span
        className={styles.fill}
        aria-hidden="true"
        style={reduce ? undefined : { clipPath }}
      >
        {children}
      </motion.span>
    </h2>
  );
};
