import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ProfileProvider, ThemeProvider } from "@/contexts";
import { Home } from "@/views/pages/Home";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";
import { CurtainTransition } from "@/components/motion/CurtainTransition/CurtainTransition";
import { ScrollProgress } from "@/components/motion/ScrollProgress/ScrollProgress";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { usePointerFx } from "@/hooks/usePointerFx";

const Projects = React.lazy(() =>
  import("@/views/pages/Projects").then((m) => ({ default: m.Projects })),
);
const ProjectDetail = React.lazy(() =>
  import("@/views/pages/ProjectDetail").then((m) => ({
    default: m.ProjectDetail,
  })),
);
const Resume = React.lazy(() =>
  import("@/views/pages/Resume").then((m) => ({ default: m.Resume })),
);
const EmailSignature = React.lazy(() =>
  import("@/views/pages/EmailSignature").then((m) => ({
    default: m.EmailSignature,
  })),
);
const NotFound = React.lazy(() =>
  import("@/views/pages/NotFound").then((m) => ({ default: m.NotFound })),
);

const ChatWidget = React.lazy(() =>
  import("@/components/chat").then((m) => ({ default: m.ChatWidget })),
);

/* Page-coloured, so a chunk still loading never flashes */
const Spinner: React.FC = () => (
  <div
    role="status"
    aria-label="Loading"
    style={{
      position: "fixed",
      inset: 0,
      zIndex: "var(--z-curtain)" as unknown as number,
      background: "var(--bg-base)",
    }}
  />
);

const AppContent: React.FC = () => {
  useSmoothScroll();
  usePointerFx();

  return (
    <>
      <ScrollProgress />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" role="main" tabIndex={-1}>
        <Suspense fallback={<Spinner />}>
          <CurtainTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<Navigate to="/" replace />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:projectId" element={<ProjectDetail />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="/email-signature" element={<EmailSignature />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </CurtainTransition>
        </Suspense>
      </main>
      <Footer />
      <Suspense fallback={null}>
        <ChatWidget />
      </Suspense>
    </>
  );
};

export const App: React.FC = () => (
  <ThemeProvider>
    <ProfileProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ProfileProvider>
  </ThemeProvider>
);
