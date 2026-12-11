import React from "react";
import { Link } from "react-router-dom";
import { PROJECT_CATEGORY_LABEL } from "@/config/site-defaults";
import { WORK_FEATURES, type WorkFeature } from "@/data/home";
import { useProfile } from "@/contexts";
import type { Project } from "@/types/domain";
import styles from "./ProjectsSection.module.css";

interface WorkSlideProps {
  project: Project;
  feature: WorkFeature;
  index: number;
  total: number;
}

const two = (n: number) => String(n).padStart(2, "0");

const WorkSlide: React.FC<WorkSlideProps> = ({
  project,
  feature,
  index,
  total,
}) => (
  <article
    className={`${styles.card} ${index % 2 ? "band-ink" : ""}`}
    style={{ "--i": index } as React.CSSProperties}
  >
    <div className={styles.copy}>
      <div className={styles.meta}>
        <span>
          {two(index + 1)} / {two(total)}
        </span>
        <span>{PROJECT_CATEGORY_LABEL[project.category]}</span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{feature.name}</h3>
        <p className={styles.sub}>{project.title}</p>
        <p className={styles.desc}>{project.description}</p>
        <ul className={styles.tags} aria-label="Technologies">
          {project.technologies.slice(0, 4).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <div className={styles.foot}>
        {feature.stat ? (
          <p className={styles.stat}>
            <strong>{feature.stat.value}</strong>
            <span>{feature.stat.label}</span>
          </p>
        ) : (
          <span />
        )}
        <Link to={`/projects/${project.id}`} className={styles.more}>
          View case study <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>

    <div className={styles.visual}>
      <img
        src={feature.image}
        alt={feature.alt}
        width={1600}
        height={1280}
        loading="lazy"
        decoding="async"
      />
    </div>
  </article>
);

/** Case studies that stack on top of each other as you scroll */
export const ProjectsSection: React.FC = () => {
  const { profile } = useProfile();
  const all = profile?.projects ?? [];
  const slides = WORK_FEATURES.flatMap((feature) => {
    const project = all.find((p) => p.id === feature.projectId);
    return project ? [{ project, feature }] : [];
  });

  return (
    <section id="projects" className={styles.section} aria-label="Projects">
      <h2 className={styles.srOnly}>Selected work</h2>
      {slides.map(({ project, feature }, i) => (
        <WorkSlide
          key={project.id}
          project={project}
          feature={feature}
          index={i}
          total={slides.length}
        />
      ))}
      {all.length > slides.length && (
        <Link to="/projects" className={styles.all}>
          View all {all.length} projects →
        </Link>
      )}
    </section>
  );
};
