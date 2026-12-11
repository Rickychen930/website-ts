import React from "react";
import styles from "./ChatWidget.module.css";

export const SPARK_PATH =
  "M10 5c.8 4.6 2.4 6.2 7 7-4.6.8-6.2 2.4-7 7-.8-4.6-2.4-6.2-7-7 4.6-.8 6.2-2.4 7-7ZM18 2c.35 2 1 2.65 3 3-2 .35-2.65 1-3 3-.35-2-1-2.65-3-3 2-.35 2.65-1 3-3Z";

export const Spark: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d={SPARK_PATH} fill="currentColor" />
  </svg>
);

/** Assistant mark: a four-point spark on an ink disc */
export const MascotAvatar: React.FC<{ className?: string }> = ({
  className,
}) => (
  <span
    aria-hidden="true"
    className={[styles.mark, className].filter(Boolean).join(" ")}
  >
    <Spark />
  </span>
);
