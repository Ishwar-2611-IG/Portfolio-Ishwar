import { Arrow } from "../../components/ui";
import type { Project } from "../../data";

interface Props {
  project: Project;
  index: number;
  total: number;
  active: boolean;
  visible: boolean;
  onSelect: () => void;
}

export function ProjectCard({ project, index, total, active, visible, onSelect }: Props) {
  const live = project.status === "Live demo";
  const label = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  return (
    <article className={`project-card${active ? " project-card--feature" : ""}`} aria-hidden={!visible} inert={!visible}>
      <img src={project.image} alt={project.title + " AI-generated concept visual"} loading="lazy" decoding="async" />
      <div className="project-overlay" />
      <div className="project-content">
        <small>{label}</small>
        <span className="project-status">{project.status}</span>
        <h3>{project.title}</h3>
        <b>{project.category}</b>{active && <small className="project-visual-label">AI-generated concept visual</small>}
        {active && <><p>{project.description}</p><div className="project-actions"><a className="arrow-link arrow-link--light" href={project.link} {...(live ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{live ? "Live Demo" : "View case study"}<Arrow /></a>{project.github && <a className="arrow-link arrow-link--light" href={project.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>}</div></>}
      </div>
      {!active && <button className="project-select" type="button" aria-label={`Expand ${project.title}`} onClick={onSelect} />}
    </article>
  );
}
