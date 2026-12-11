import React from "react";
import { Link } from "react-router-dom";
import { CHAT_TOPICS, type ChatTopic } from "./chatTopics";
import { Spark } from "./MascotAvatar";
import styles from "./ChatWidget.module.css";

const RAIL_LINKS = [
  { to: "/projects", label: "Work", path: "M4 8h16v11H4zM9 8V5h6v3" },
  { to: "/resume", label: "Résumé", path: "M6 3h9l3 3v15H6zM9 11h6M9 15h6" },
  { to: "/#contact", label: "Contact", path: "M4 6h16v12H4zm0 1 8 6 8-6" },
];

/** Desktop icon rail down the left edge of the chat */
export const ChatRail: React.FC<{ onNavigate: () => void }> = ({
  onNavigate,
}) => (
  <nav className={styles.rail} aria-label="Chat shortcuts">
    <Spark className={styles.railSpark} />
    <span className={`${styles.railItem} ${styles.current}`} aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M12 4a8 8 0 0 0-7 12l-1 4 4-1a8 8 0 1 0 4-15z" />
      </svg>
    </span>
    {RAIL_LINKS.map((link) => (
      <Link
        key={link.to}
        to={link.to}
        onClick={onNavigate}
        className={styles.railItem}
        aria-label={link.label}
        title={link.label}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={link.path} />
        </svg>
      </Link>
    ))}
    <span className={styles.railWord} aria-hidden="true">
      ricky chen
    </span>
  </nav>
);

interface ChatSideProps {
  topic?: ChatTopic;
  onAsk: (question: string) => void;
  onNavigate: () => void;
}

/** Wide-screen side panel: four topics, or the one being talked about */
export const ChatSide: React.FC<ChatSideProps> = ({
  topic,
  onAsk,
  onNavigate,
}) => (
  <aside className={styles.side} aria-label="Topics">
    {topic ? (
      <div key={topic.id} className={styles.focus}>
        <img src={topic.image} alt="" loading="lazy" decoding="async" />
        <div className={styles.caption}>
          <p>{topic.label}</p>
          <span>{topic.blurb}</span>
          <div>
            <Link to="/projects" onClick={onNavigate}>
              See projects
            </Link>
            <Link to="/resume" onClick={onNavigate}>
              Read résumé
            </Link>
          </div>
        </div>
      </div>
    ) : (
      <ul className={styles.grid}>
        {CHAT_TOPICS.map((t) => (
          <li key={t.id}>
            <button type="button" onClick={() => onAsk(t.question)}>
              <img src={t.image} alt="" loading="lazy" decoding="async" />
              <span>{t.label}</span>
            </button>
          </li>
        ))}
      </ul>
    )}
  </aside>
);
