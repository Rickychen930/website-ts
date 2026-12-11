import React, { useState } from "react";
import { SectionHead } from "@/components/layout/SectionHead/SectionHead";
import { SERVICES } from "@/data/home";
import styles from "./ServicesSection.module.css";

const two = (n: number) => String(n).padStart(2, "0");

/** Service rows; the sticky preview follows the hovered or focused row */
export const ServicesSection: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="stack" className={styles.section} aria-label="Services">
      <SectionHead
        title="Five things I do well"
        aside="One person from the first call to launch day and after: design, build and support."
      />
      <div className={styles.layout}>
        <ul className={styles.list}>
          {SERVICES.map((s, i) => (
            <li
              key={s.title}
              tabIndex={0}
              data-active={i === active}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={styles.row}
            >
              <img
                className={styles.thumb}
                src={s.image}
                alt=""
                loading="lazy"
              />
              <span className={styles.num}>{two(i + 1)}</span>
              <h3>{s.title}</h3>
              <div>
                <p>{s.text}</p>
                <p className={styles.tools}>{s.tools.join(" · ")}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.preview} aria-hidden="true">
          {SERVICES.map((s, i) => (
            <img
              key={s.title}
              src={s.image}
              alt=""
              loading="lazy"
              data-active={i === active}
            />
          ))}
          <span>
            {two(active + 1)} / {two(SERVICES.length)}
          </span>
        </div>
      </div>
    </section>
  );
};
