import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";

import { Sidebar, MobileHeader }   from "./components/layout";
import { Hero }                     from "./sections/Hero";
import { About }                    from "./sections/About";
import { Work }                     from "./sections/Work";
import { Skills }                   from "./sections/Skills";
import { CurrentlyLearning }        from "./sections/CurrentlyLearning";
import { Experience }               from "./sections/Experience";
import { Contact }                  from "./sections/Contact";
import { useScrollSpy }             from "./hooks/useScrollSpy";
import { scrollToSection }          from "./utils/scroll";
import "./styles/index.css";
import "./styles/portfolio-3d.css";

export default function App() {

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const root = document.querySelector(".portfolio-3d");
    if (!root) return;
    let active: HTMLElement | null = null;
    let frame = 0;
    const reset = () => {
      if (active) {
        active.style.removeProperty("--tilt-x");
        active.style.removeProperty("--tilt-y");
        active.style.removeProperty("--light-x");
        active.style.removeProperty("--light-y");
      }
      active = null;
    };
    const onMove = (event: Event) => {
      const e = event as PointerEvent;
      if (e.pointerType === "touch" || !(e.target instanceof Element)) return;
      const target = e.target.closest<HTMLElement>(".portrait-wrap, .project-card--feature, .skill-card, .learning-card");
      if (!target) { reset(); return; }
      if (active !== target) { reset(); active = target; }
      const r = target.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(r.width, 1)));
      const y = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(r.height, 1)));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (active !== target) return;
        target.style.setProperty("--tilt-x", `${(0.5 - y) * 11}deg`);
        target.style.setProperty("--tilt-y", `${(x - 0.5) * 13}deg`);
        target.style.setProperty("--light-x", `${x * 100}%`);
        target.style.setProperty("--light-y", `${y * 100}%`);
      });
    };
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", reset);
    return () => { cancelAnimationFrame(frame); reset(); root.removeEventListener("pointermove", onMove); root.removeEventListener("pointerleave", reset); };
  }, []);

  const { progress, active } = useScrollSpy();
  const [menuOpen, setMenuOpen] = useState(false);

  const go = useCallback((id: string) => {
    scrollToSection(id);
    setMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => setMenuOpen((open) => !open), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell portfolio-3d">
        <a className="skip-link" href="#main">Skip to content</a>

        <Sidebar active={active} progress={progress} onNavigate={go} />
        <MobileHeader
          progress={progress}
          menuOpen={menuOpen}
          onToggleMenu={toggleMenu}
          onNavigate={go}
        />
        <main id="main">
          <Hero       onNavigate={go} />
          <About      onNavigate={go} />
          <Work />
          <Skills />
          <CurrentlyLearning />
          <Experience />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
}