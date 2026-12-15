import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { m, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

import Navbar from "./components/Navbar";
import Background from "./components/Background";
import PageLoader from "./components/PageLoader";
import Home from "./pages/Home";

const LabIndex = lazy(() => import("./pages/LabIndex"));
const LabExperiment = lazy(() => import("./pages/LabExperiment"));
const NotFound = lazy(() => import("./pages/NotFound"));

function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    console.log(
      "%c💌 Ce message est destiné à celle qui partage ma vie, je t'aime plus que tout, merci de toujours me tirer vers le haut. -A",
      "color: pink; font-size: 16px; font-style: italic;"
    );
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-gray-950 text-white font-sans overflow-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-accent-300 focus:text-gray-950"
      >
        {t("a11y.skip")}
      </a>
      <ScrollToTopOnNavigate />
      <Background />
      <Navbar />
      <main id="main" className="relative z-10 flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lab" element={<LabIndex />} />
            <Route path="/lab/:slug" element={<LabExperiment />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="relative z-10 text-center text-gray-500 text-sm py-10">
        © {new Date().getFullYear()} Alexandre B. {t("footer.text")}
      </footer>

      <AnimatePresence>
        {showScrollTop && (
          <m.button
            key="scroll-top"
            onClick={() => window.scrollTo({ top: 0 })}
            className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-accent-300 text-gray-950 flex items-center justify-center shadow-xl hover:bg-accent-200 transition-colors duration-300 z-50"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            aria-label={t("a11y.backToTop")}
          >
            <span className="text-xl font-bold" aria-hidden="true">↑</span>
          </m.button>
        )}
      </AnimatePresence>
    </div>
  );
}
