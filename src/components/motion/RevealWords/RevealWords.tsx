import React, { useRef } from "react";
import { useInView } from "@/lib/motion";
import styles from "./RevealWords.module.css";

interface RevealWordsProps {
  children: React.ReactNode;
}

/** Wrap every word in a mask, keeping inline elements such as <em> intact */
const split = (node: React.ReactNode, next: () => number): React.ReactNode => {
  if (typeof node === "string") {
    return node.split(/(\s+)/).map((part, i) =>
      part.trim() ? (
        <span key={i} className={styles.mask}>
          <span
            className={styles.word}
            style={{ "--i": next() } as React.CSSProperties}
          >
            {part}
          </span>
        </span>
      ) : (
        part
      ),
    );
  }
  if (Array.isArray(node)) {
    return node.map((child, i) => (
      <React.Fragment key={i}>{split(child, next)}</React.Fragment>
    ));
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return React.cloneElement(
      node,
      undefined,
      split(node.props.children, next),
    );
  }
  return node;
};

/** Heading text that rises word by word when it scrolls into view */
export const RevealWords: React.FC<RevealWordsProps> = ({ children }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  let index = 0;

  return (
    <span ref={ref} className={styles.words} data-seen={seen || undefined}>
      {split(children, () => index++)}
    </span>
  );
};
