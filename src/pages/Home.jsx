import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Hero from "../components/Hero";
import LabShowcase from "../components/LabShowcase";
import Projects from "../components/Projects";
import About from "../components/About";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Home() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  useDocumentTitle(t("meta.title"));

  useEffect(() => {
    const target = location.state?.section;
    if (target) {
      document.getElementById(target)?.scrollIntoView();
      navigate(location.pathname, { replace: true, state: null });
    } else if (location.hash) {
      window.history.replaceState(null, "", location.pathname);
    }
  }, [location, navigate]);

  return (
    <>
      <Hero />
      <LabShowcase />
      <Projects />
      <About />
    </>
  );
}
