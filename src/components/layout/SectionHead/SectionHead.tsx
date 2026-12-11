import React from "react";
import { Link } from "react-router-dom";
import styles from "./SectionHead.module.css";

interface SectionHeadProps {
  title: string;
  /** Small superscript figure, e.g. the number of projects */
  count?: number | string;
  sub?: string;
  /** Optional underlined link under the sub text */
  link?: { to: string; label: string };
  as?: "h2" | "h3";
}

/** Big tight heading on the left; short note and link on the right */
export const SectionHead: React.FC<SectionHeadProps> = ({
  title,
  count,
  sub,
  link,
  as: Tag = "h2",
}) => (
  <header className={styles.head}>
    <Tag className={styles.title}>
      {title}
      {count !== undefined && <sup className={styles.count}>({count})</sup>}
    </Tag>
    {(sub || link) && (
      <div className={styles.side}>
        {sub && <p>{sub}</p>}
        {link && (
          <Link to={link.to} className={styles.link}>
            {link.label}
          </Link>
        )}
      </div>
    )}
  </header>
);
