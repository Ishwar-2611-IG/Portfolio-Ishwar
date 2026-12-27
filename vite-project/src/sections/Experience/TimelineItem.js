import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { VIEWPORT, fadeUp } from "../../utils/motion";
export function TimelineItem({ item, value, index, onHover }) {
    const hoverTimer = useRef(null);
    function clearHover() {
        if (hoverTimer.current !== null)
            clearTimeout(hoverTimer.current);
        hoverTimer.current = null;
    }
    useEffect(() => () => {
        if (hoverTimer.current !== null)
            clearTimeout(hoverTimer.current);
    }, []);
    function handlePointerEnter(event) {
        if (event.pointerType !== "mouse")
            return;
        clearHover();
        hoverTimer.current = setTimeout(onHover, 140);
    }
    return (_jsx(motion.div, { variants: fadeUp, initial: "hidden", whileInView: "show", viewport: VIEWPORT, transition: { delay: index * 0.1 }, children: _jsxs(AccordionItem, { value: value, className: "experience-item", children: [_jsxs(AccordionTrigger, { className: "experience-trigger", onPointerEnter: handlePointerEnter, onPointerLeave: clearHover, onPointerDown: clearHover, children: [_jsx("span", { className: "experience-index", children: String(index + 1).padStart(2, "0") }), _jsx("span", { className: "experience-date", children: item.date }), _jsxs("span", { className: "experience-summary", children: [_jsx("span", { className: "experience-role", children: item.role }), _jsx("span", { className: "experience-company", children: item.company }), item.location && (_jsx("span", { className: "experience-location", children: item.location }))] })] }), _jsx(AccordionContent, { className: "experience-accordion-content", children: _jsxs("div", { className: "experience-details", children: [_jsx("p", { className: "experience-description", children: item.detail }), item.highlights && item.highlights.length > 0 && (_jsx("ul", { className: "experience-highlights", children: item.highlights.map((highlight) => {
                                    const separator = highlight.indexOf(":");
                                    const title = separator >= 0 ? highlight.slice(0, separator) : "";
                                    const description = separator >= 0 ? highlight.slice(separator + 1).trim() : highlight;
                                    return (_jsxs("li", { children: [title && _jsxs("strong", { children: [title, ": "] }), description] }, highlight));
                                }) }))] }) })] }) }));
}
