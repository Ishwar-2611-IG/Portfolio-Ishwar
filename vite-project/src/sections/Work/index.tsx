import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionLabel } from "../../components/ui";
import { projects } from "../../data";
import { motion } from "motion/react";
import { fadeUp, VIEWPORT } from "../../utils/motion";
import { ProjectCard } from "./ProjectCard";

export function Work() {
  const [active, setActive] = useState(0);
  const wheelTime = useRef(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const last = projects.length - 1;
  const start = Math.max(0, Math.min(active - 1, last - 2));
  const go = (i: number) => setActive(Math.max(0, Math.min(last, i)));
  const style = {
    "--desktop-offset": `calc(-${start * 20}% - ${start * 8.4}px)`,
    "--mobile-offset": `calc(-${active * 100}% - ${active * 14}px)`,
  } as CSSProperties;

  return (
    <section className="work section" id="work" aria-labelledby="work-title">
      <motion.div className="section-heading" variants={fadeUp} initial="hidden" whileInView="show" viewport={VIEWPORT}>
        <div>
          <SectionLabel number="03">Selected Work</SectionLabel>
          <h2 id="work-title">Featured<br /><em>projects.</em></h2>
        </div>
        <div className="section-intro">
          <p>A curated showcase of my deployed projects and the products I'm building next.</p>
          <div className="project-controls">
            <button type="button" aria-label="Previous project" disabled={active === 0} onClick={() => go(active - 1)}><ChevronLeft size={20} /></button>
            <span aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
            <button type="button" aria-label="Next project" disabled={active === last} onClick={() => go(active + 1)}><ChevronRight size={20} /></button>
          </div>
        </div>
      </motion.div>
      <div className="project-carousel" role="region" aria-roledescription="carousel" aria-label="Featured projects" tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); go(active + (e.key === "ArrowRight" ? 1 : -1)); }
          if (e.key === "Home" || e.key === "End") { e.preventDefault(); go(e.key === "Home" ? 0 : last); }
        }}
        onWheel={(e) => {
          if (Math.abs(e.deltaX) < 12 || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          const now = Date.now();
          if (now - wheelTime.current < 400) return;
          wheelTime.current = now;
          go(active + (e.deltaX > 0 ? 1 : -1));
        }}
        onTouchStart={(e) => { touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
        onTouchEnd={(e) => {
          if (!touchStart.current) return;
          const dx = e.changedTouches[0].clientX - touchStart.current.x;
          const dy = e.changedTouches[0].clientY - touchStart.current.y;
          touchStart.current = null;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(active + (dx < 0 ? 1 : -1));
        }}>
        <div className="project-rail" style={style}>
          {projects.map((project, i) => <ProjectCard key={project.title} project={project} index={i} total={projects.length} active={i === active} visible={i >= start && i <= start + 2} onSelect={() => go(i)} />)}
        </div>
      </div>
      <p className="rail-note">Scroll horizontally, swipe, or use the arrows to explore.</p>
    </section>
  );
}
