import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, LayoutGroup } from "@/lib/motion";
import { useTheme } from "@/contexts/ThemeContext";
import { NAV_OFFSET, scrollToSection } from "@/utils/scrollToSection";
import { NAV_LINKS } from "./navLinks";
import styles from "./Header.module.css";

/** The bar hides after this long without scrolling */
const IDLE_MS = 5000;

const SunIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <circle
      cx="12"
      cy="12"
      r="4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path
      d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path
      d="M4 6h16v12H4zm0 1 8 6 8-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path
      d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const Header: React.FC = () => {
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [idle, setIdle] = useState(false);

  // Sticky bars read this to move up while the header is tucked away
  useEffect(() => {
    document.documentElement.toggleAttribute("data-nav-hidden", idle);
  }, [idle]);

  // Hide when idle; scrolling or moving the pointer to the top brings it back
  useEffect(() => {
    let timer = 0;
    const wake = () => {
      setIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIdle(true), IDLE_MS);
    };
    const onPointer = (e: PointerEvent) => {
      if (e.clientY < NAV_OFFSET) wake();
    };
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [pathname]);

  // Scroll state: glass pill on scroll, and the active section = lowest anchor
  // that crossed the nav line.
  useEffect(() => {
    let raf = 0;
    let activeY = Number.NEGATIVE_INFINITY;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 48);

      if (pathname !== "/") return;
      // Rect reads force layout while scroll-linked transforms are animating,
      // so re-evaluate the active section only after ~48px of travel
      if (Math.abs(y - activeY) < 48) return;
      activeY = y;
      const line = NAV_OFFSET + window.innerHeight * 0.25;
      let current = "";
      let nearest = Number.NEGATIVE_INFINITY;
      for (const { id } of NAV_LINKS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line && top > nearest) {
          nearest = top;
          current = id;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Lock scrolling behind the full-screen menu (Lenis or native)
  useEffect(() => {
    if (menuOpen) window.__lenis?.stop();
    else window.__lenis?.start();
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    if (pathname.startsWith("/projects")) setActive("projects");
    else if (pathname !== "/") setActive("");
  }, [pathname]);

  const goTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (pathname === "/" && scrollToSection(id)) return;
    navigate(`/#${id}`);
  };

  // At the top of the home page the bar sits bare on the dark hero
  const overHero = pathname === "/" && !scrolled && !menuOpen;

  return (
    <header
      className={[
        styles.header,
        overHero && styles.overHero,
        idle && !menuOpen && styles.idle,
      ]
        .filter(Boolean)
        .join(" ")}
      role="banner"
    >
      <div className={styles.inner}>
        <Link to="/" className={styles.logo} aria-label="Ricky Chen — home">
          Ricky Chen
        </Link>
        <span className={styles.rule} aria-hidden="true" />

        <nav className={styles.nav} aria-label="Main navigation">
          <LayoutGroup id="main-nav">
            {NAV_LINKS.map(({ id, label }) => (
              <a
                key={id}
                href={`/#${id}`}
                onClick={(e) => goTo(e, id)}
                className={[styles.navLink, active === id && styles.navActive]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={active === id ? "location" : undefined}
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-line"
                    className={styles.navLine}
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
              </a>
            ))}
          </LayoutGroup>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.round}
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                className={styles.iconSwap}
                initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {theme === "dark" ? <SunIcon /> : <MoonIcon />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a
            href="/#contact"
            onClick={(e) => goTo(e, "contact")}
            className={styles.round}
            aria-label="Contact Ricky"
            title="Contact Ricky"
          >
            <MailIcon />
          </a>
          <button
            className={`${styles.round} ${styles.menuBtn}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span className={styles.menuLine} data-open={menuOpen} />
            <span className={styles.menuLine} data-open={menuOpen} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className={styles.mobileMenu}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile navigation" className={styles.mobileNav}>
              {NAV_LINKS.map(({ id, label }, i) => (
                <motion.a
                  key={id}
                  href={`/#${id}`}
                  onClick={(e) => goTo(e, id)}
                  className={styles.mobileLink}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.15 + i * 0.05,
                  }}
                >
                  {label}
                </motion.a>
              ))}
            </nav>
            <Link
              to="/resume"
              className={styles.mobileCta}
              onClick={() => setMenuOpen(false)}
            >
              View résumé
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
