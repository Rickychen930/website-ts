import React from "react";
import { Link } from "react-router-dom";
import { Section } from "@/components/layout/Section/Section";
import { SectionHead } from "@/components/layout/SectionHead/SectionHead";
import { FlowMedia } from "@/components/ui/FlowMedia/FlowMedia";
import { sitePlateForProject } from "@/config/flowMedia";
import { PROJECT_CATEGORY_LABEL } from "@/config/site-defaults";
import { useProfile } from "@/contexts";
import styles from "./ProjectsSection.module.css";

const MAX_ON_HOME = 6;
const TONES = ["paper", "ink", "grey"] as const;

const yearOf = (d?: string) => (d ? new Date(d).getFullYear() : "");

/**
 * Case-study cards pile up as you scroll: each sticks a little lower than the
 * last. Info on the left, the real site on the right; tones alternate.
 */
export const ProjectsSection: React.FC = () => {
  const { profile } = useProfile();
  const all = profile?.projects ?? [];
  const ids = all.map((p) => p.id);
  const shown = all.slice(0, MAX_ON_HOME);

  return (
    <Section id="projects">
      <SectionHead
        title="Selected work"
        count={all.length}
        sub={`A product case study and ${Math.max(shown.length - 1, 0)} recent launches, each built end to end.`}
        link={{ to: "/projects", label: `All ${all.length} projects` }}
      />

      {shown.length === 0 ? (
        <p className={styles.empty}>No projects yet.</p>
      ) : (
        <div className={styles.stack}>
          {shown.map((project, i) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className={`${styles.card} ${styles[TONES[i % TONES.length]]}`}
              style={{ "--i": i } as React.CSSProperties}
              aria-label={`${project.title} — view case study`}
            >
              <span className={styles.info}>
                <span className={styles.meta}>
                  <span>
                    {String(i + 1).padStart(2, "0")} /{" "}
                    {String(shown.length).padStart(2, "0")}
                  </span>
                  <span>{PROJECT_CATEGORY_LABEL[project.category]}</span>
                </span>
                <h3 className={styles.title}>{project.title}</h3>
                <span className={styles.sub}>
                  {yearOf(project.startDate)}
                  {project.isActive ? " · Live" : " · Case study"}
                </span>
                <p className={styles.desc}>{project.description}</p>
                <span className={styles.tags}>
                  {project.technologies.slice(0, 4).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
                <span className={styles.cta}>
                  View case study
                  <span className={styles.ctaArrow} aria-hidden="true">
                    →
                  </span>
                </span>
              </span>
              <span className={styles.media} aria-hidden="true">
                <FlowMedia
                  item={sitePlateForProject(ids, project.id, project.title)}
                  srcOverride={project.imageUrl}
                  showPendingLabel={false}
                />
                {project.mobileImageUrl && (
                  <img
                    className={styles.phone}
                    src={project.mobileImageUrl}
                    alt=""
                    loading="lazy"
                  />
                )}
              </span>
            </Link>
          ))}
        </div>
      )}
    </Section>
  );
};
