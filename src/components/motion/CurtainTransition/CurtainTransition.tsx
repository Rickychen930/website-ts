import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "@/lib/motion";
import { useLocation } from "react-router-dom";
import styles from "./CurtainTransition.module.css";

interface CurtainTransitionProps {
  children: React.ReactNode;
}

const EASE = [0.76, 0, 0.24, 1] as const;
const routeLabel = (pathname: string): string => {
  if (pathname === "/") return "Home";
  if (pathname === "/projects") return "Projects";
  if (pathname.startsWith("/projects/")) return "Project";
  if (pathname === "/resume") return "Résumé";
  return "Page not found";
};

/** Navy panel + trailing accent band sweep up on every route change */
export const CurtainTransition: React.FC<CurtainTransitionProps> = ({
  children,
}) => {
  const location = useLocation();
  const reduce = useReducedMotion();
  // A direct visit or reload shows the page at once; the curtain is only
  // for moving between routes
  const loadPath = useRef<string | null>(location.pathname);
  if (loadPath.current && loadPath.current !== location.pathname) {
    loadPath.current = null;
  }
  const plainLoad = loadPath.current === location.pathname;

  useEffect(() => {
    if (location.hash) return;
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  const hold = plainLoad ? 0 : 0.2;
  const wipe = 0.7;
  const lift = { clipPath: "inset(0% 0% 100% 0%)" };

  return (
    <>
      {!reduce && !plainLoad && (
        <AnimatePresence mode="wait">
          <div key={location.pathname + "-curtain"} aria-hidden="true">
            <motion.div
              className={styles.trail}
              initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
              animate={lift}
              transition={{ duration: wipe, ease: EASE, delay: hold + 0.12 }}
            />
            <motion.div
              className={styles.curtain}
              initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
              animate={lift}
              transition={{ duration: wipe, ease: EASE, delay: hold }}
            >
              <motion.span
                className={styles.label}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: [0, 1, 1, 0], y: [24, 0, 0, -12] }}
                transition={{ duration: 0.7, times: [0, 0.35, 0.7, 1] }}
              >
                {routeLabel(location.pathname)}
              </motion.span>
            </motion.div>
          </div>
        </AnimatePresence>
      )}
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={reduce || plainLoad ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
            delay: hold + 0.1,
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
};
