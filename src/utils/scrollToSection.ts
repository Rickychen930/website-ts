/** Height the floating nav covers; used for the active-section line */
export const NAV_OFFSET = 96;

/**
 * Smooth-scroll to a home-page section anchor. Header clearance comes from
 * `scroll-padding-top` on <html>, which both Lenis and native scrolling honour.
 */
export const scrollToSection = (id: string): boolean => {
  const el = document.getElementById(id);
  if (!el) return false;

  const far =
    Math.abs(el.getBoundingClientRect().top) > window.innerHeight * 1.5;
  const doc = document as Document & {
    startViewTransition?: (update: () => void) => unknown;
  };
  if (far && doc.startViewTransition) {
    doc.startViewTransition(() => jumpToSection(el));
  } else if (window.__lenis) {
    window.__lenis.scrollTo(el, { duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  return true;
};

/** Land on a section at once, with no travel */
export const jumpToSection = (el: HTMLElement): void => {
  if (window.__lenis) window.__lenis.scrollTo(el, { immediate: true });
  else
    el.scrollIntoView({
      behavior: "instant" as ScrollBehavior,
      block: "start",
    });
};
