import React from "react";
import styles from "./PillLink.module.css";

interface PillLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "solid" | "light";
}

/** Pill call-to-action with a round arrow badge */
export const PillLink: React.FC<PillLinkProps> = ({
  variant = "solid",
  className,
  children,
  ...rest
}) => (
  <a
    {...rest}
    className={[styles.pill, styles[variant], className]
      .filter(Boolean)
      .join(" ")}
  >
    <span>{children}</span>
    <span className={styles.badge} aria-hidden="true">
      →
    </span>
  </a>
);
