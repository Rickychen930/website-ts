import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HeroSection } from "@/views/sections/HeroSection/HeroSection";
import { IntroSection } from "@/views/sections/IntroSection/IntroSection";
import { ProjectsSection } from "@/views/sections/ProjectsSection/ProjectsSection";
import { ServicesSection } from "@/views/sections/ServicesSection/ServicesSection";
import { ProcessSection } from "@/views/sections/ProcessSection/ProcessSection";
import { AboutSection } from "@/views/sections/AboutSection/AboutSection";
import { ResumeSection } from "@/views/sections/ResumeSection/ResumeSection";
import { FaqSection } from "@/views/sections/FaqSection/FaqSection";
import { ContactSection } from "@/views/sections/ContactSection/ContactSection";
import { Ribbon } from "@/components/motion/Ribbon/Ribbon";
import { STACK_NAMES } from "@/config/flowMedia";
import { useSEO } from "@/hooks/useSEO";
import { jumpToSection } from "@/utils/scrollToSection";

export const Home: React.FC = () => {
  const location = useLocation();

  // Arriving via /#section (from another page): jump under the curtain, then
  // once more after late layout, so nothing scrolls past in view
  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) return;
    const jump = () => {
      const el = document.getElementById(id);
      if (el) jumpToSection(el);
    };
    const timers = [60, 450].map((ms) => window.setTimeout(jump, ms));
    return () => timers.forEach(window.clearTimeout);
  }, [location.key, location.hash]);

  useSEO({
    title: "Ricky Chen — Software Engineer · AI & Full-Stack Developer, Sydney",
    description:
      "Sydney-based software engineer and Master of AI candidate (UTS). Ex-Samsung R&D. Builds LLM chatbots, AI workflows and full-stack platforms.",
    image: "/media/flow/hero-silicon-dawn.jpg",
    type: "profile",
  });

  return (
    <>
      <HeroSection />
      <IntroSection />
      <ProjectsSection />
      <Ribbon items={STACK_NAMES} speed={38} />
      <ServicesSection />
      <ProcessSection />
      <AboutSection />
      <ResumeSection />
      <FaqSection />
      <ContactSection />
    </>
  );
};
