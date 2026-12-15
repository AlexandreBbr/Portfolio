import { useEffect, useState } from "react";
import { SECTIONS } from "../data/profile";

export default function useActiveSection(enabled) {
  const [activeSection, setActiveSection] = useState(SECTIONS[0]);

  useEffect(() => {
    if (!enabled) return;
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      const current = SECTIONS.find((id) => {
        const section = document.getElementById(id);
        return (
          section &&
          scrollPosition >= section.offsetTop &&
          scrollPosition < section.offsetTop + section.offsetHeight
        );
      });
      if (current) setActiveSection(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [enabled]);

  return enabled ? activeSection : null;
}
