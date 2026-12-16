import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FlaskConical, Menu, X } from "lucide-react";
import { m, AnimatePresence } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";
import useActiveSection from "../hooks/useActiveSection";
import { NAV_SECTIONS } from "../data/profile";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === "/";
  const onLab = pathname.startsWith("/lab");
  const activeSection = useActiveSection(onHome);

  const links = NAV_SECTIONS.map((id) => ({ id, label: t(`navbar.${id}`) }));

  const goToSection = (id) => {
    setIsOpen(false);
    if (onHome) document.getElementById(id)?.scrollIntoView();
    else navigate("/", { state: { section: id } });
  };

  const linkClass = (active) =>
    `inline-flex items-center min-h-6 hover:text-accent-300 transition ${active ? "text-accent-300 font-semibold" : ""}`;

  const labLink = (extraClass = "") => (
    <Link
      to="/lab"
      onClick={() => setIsOpen(false)}
      className={`flex items-center gap-1.5 ${linkClass(onLab)} ${extraClass}`}
      aria-current={onLab ? "page" : undefined}
    >
      <FlaskConical size={16} aria-hidden="true" />
      {t("navbar.lab")}
    </Link>
  );

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800/80">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <button onClick={() => goToSection("hero")} className="font-mono font-bold text-accent-300" aria-label={t("a11y.home")}>
          Alexandre B.
        </button>

        <ul className="hidden md:flex items-center gap-6 lg:gap-8 text-sm text-gray-300">
          {links.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => goToSection(id)}
                className={linkClass(activeSection === id)}
                aria-current={activeSection === id ? "true" : undefined}
              >
                {label}
              </button>
            </li>
          ))}
          <li>{labLink()}</li>
          <li>
            <LanguageSwitcher />
          </li>
        </ul>

        <button
          className="md:hidden text-gray-300"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={t("a11y.menu")}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <m.ul
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="md:hidden bg-gray-950 border-t border-gray-800 px-4 py-4 space-y-4 text-gray-300"
          >
            {links.map(({ id, label }) => (
              <li key={id}>
                <button
                  onClick={() => goToSection(id)}
                  className={`w-full text-left ${linkClass(activeSection === id)}`}
                  aria-current={activeSection === id ? "true" : undefined}
                >
                  {label}
                </button>
              </li>
            ))}
            <li>{labLink("w-full")}</li>
            <li className="pt-4 border-t border-gray-800">
              <LanguageSwitcher />
            </li>
          </m.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
