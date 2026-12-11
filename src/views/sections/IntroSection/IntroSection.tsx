import React from "react";
import { ScrollWords } from "@/components/motion/ScrollWords/ScrollWords";
import { useProfile } from "@/contexts";
import { scrollToSection } from "@/utils/scrollToSection";
import styles from "./IntroSection.module.css";

const TECH = [
  "React",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "Python",
  "Swift",
  "Firebase",
];

/** Big opening statement, tools with project counts, three-column summary */
export const IntroSection: React.FC = () => {
  const { profile } = useProfile();
  const projects = profile?.projects ?? [];
  const chips = TECH.map((name) => ({
    name,
    count: projects.filter((p) => p.technologies.includes(name)).length,
  })).filter((c) => c.count > 0);

  return (
    <section id="intro" className={styles.section} aria-label="Overview">
      <div className={styles.inner}>
        <ScrollWords
          as="h2"
          className={styles.statement}
          text="A product is judged the first time someone uses it. I make sure it holds up."
        />

        <ul className={styles.chips} aria-label="Tools by number of projects">
          {chips.map(({ name, count }) => (
            <li key={name}>
              {name}
              <span>{count} built</span>
            </li>
          ))}
        </ul>

        <div className={styles.cols}>
          <div>
            <h3>What I do</h3>
            <p>
              AI features and full-stack platforms, from requirements and
              architecture through to testing and release.
            </p>
          </div>
          <div>
            <h3>Who it&apos;s for</h3>
            <p>
              Engineering teams hiring a developer, and businesses that need a
              site or internal system that works.
            </p>
          </div>
          <div>
            <h3>What you get</h3>
            <p>
              Software that loads fast, reads clearly on every screen and is
              easy to maintain.{" "}
              <a
                href="#about"
                onClick={(e) => {
                  if (scrollToSection("about")) e.preventDefault();
                }}
              >
                About me
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
