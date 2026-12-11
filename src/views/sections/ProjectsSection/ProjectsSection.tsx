import React from "react";
import { Link } from "react-router-dom";
import { Section } from "@/components/layout/Section/Section";
import { OutlineHeading } from "@/components/motion/OutlineHeading/OutlineHeading";
import { FlowMedia } from "@/components/ui/FlowMedia/FlowMedia";
import { sitePlateFor, sitePlateForProject } from "@/config/flowMedia";
import { PROJECT_CATEGORY_LABEL } from "@/config/site-defaults";
import { useProfile } from "@/contexts";
import styles from "./ProjectsSection.module.css";

const MAX_ON_HOME = 6;

const yearOf = (d?: string) => (d ? new Date(d).getFullYear() : "");

/**
 * Cards pile up as you scroll: each one sticks a little lower than the last,
 * so the earlier projects peek out above the current one.
 */
export const ProjectsSection: React.FC = () => {
  const { profile } = useProfile();
  const all = profile?.projects ?? [];
  const ids = all.map((p) => p.id);
  const shown = all.slice(0, MAX_ON_HOME);

  return (
    <Section id="projects">
      <OutlineHeading>Projects</OutlineHeading>

      {shown.length === 0 ? (
        <p className={styles.empty}>No projects yet.</p>
      ) : (
        <div className={styles.stack}>
          {shown.map((project, i) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className={styles.card}
              style={{ "--i": i } as React.CSSProperties}
              aria-label={`${project.title} — view case study`}
            >
              <span className={styles.bar}>
                <span className={styles.idx}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.cat}>
                  {PROJECT_CATEGORY_LABEL[project.category]} ·{" "}
                  {yearOf(project.startDate)}
                </span>
                <span className={styles.pill}>
                  {project.isActive ? "Live project" : "Case study"}{" "}
                  <span aria-hidden="true">↗</span>
                </span>
              </span>
              <span className={styles.body}>
                <span className={styles.collage} aria-hidden="true">
                  <span className={styles.shotA}>
                    <FlowMedia
                      item={sitePlateForProject(ids, project.id, project.title)}
                      srcOverride={project.imageUrl}
                      showPendingLabel={false}
                    />
                  </span>
                  <span className={styles.shotB}>
                    <FlowMedia
                      item={sitePlateFor(i + 4)}
                      srcOverride={project.mobileImageUrl}
                      showPendingLabel={false}
                    />
                  </span>
                </span>
                <span className={styles.info}>
                  <h3 className={styles.title}>{project.title}</h3>
                  <p className={styles.desc}>{project.description}</p>
                  <span className={styles.tags}>
                    {project.technologies.slice(0, 4).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}

      {all.length > 0 && (
        <div className={styles.more}>
          <Link to="/projects" className={styles.moreLink}>
            <span>View all {all.length} projects</span>
            <span className={styles.moreArrow} aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      )}
    </Section>
  );
};
