import { motion } from "motion/react";
import { useEffect, useRef, type PointerEvent } from "react";
import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Experience } from "../../data";
import { VIEWPORT, fadeUp } from "../../utils/motion";

interface Props {
  item:    Experience;
  value:   string;
  index:   number;
  onHover: () => void;
}

export function TimelineItem({ item, value, index, onHover }: Props) {
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function clearHover() {
    if (hoverTimer.current !== null) clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  }
  useEffect(() => () => {
    if (hoverTimer.current !== null) clearTimeout(hoverTimer.current);
  }, []);
  function handlePointerEnter(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "mouse") return;
    clearHover();
    hoverTimer.current = setTimeout(onHover, 140);
  }
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      transition={{ delay: index * 0.1 }}
    >
      <AccordionItem
        value={value}
        className="experience-item"
      >
        <AccordionTrigger className="experience-trigger" onPointerEnter={handlePointerEnter} onPointerLeave={clearHover} onPointerDown={clearHover}>
          <span className="experience-index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="experience-date">{item.date}</span>
          <span className="experience-summary">
            <span className="experience-role">{item.role}</span>
            <span className="experience-company">{item.company}</span>
            {item.location && (
              <span className="experience-location">{item.location}</span>
            )}
          </span>
        </AccordionTrigger>

        <AccordionContent className="experience-accordion-content">
          <div className="experience-details">
            <p className="experience-description">{item.detail}</p>

            {item.highlights && item.highlights.length > 0 && (
              <ul className="experience-highlights">
                {item.highlights.map((highlight) => {
                  const separator  = highlight.indexOf(":");
                  const title      = separator >= 0 ? highlight.slice(0, separator) : "";
                  const description = separator >= 0 ? highlight.slice(separator + 1).trim() : highlight;

                  return (
                    <li key={highlight}>
                      {title && <strong>{title}: </strong>}
                      {description}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </motion.div>
  );
}