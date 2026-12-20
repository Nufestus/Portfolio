import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ArrowIcon, UiIcon } from "./icons";

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const symbol =
    project.visual === "fractol"
      ? "asterisk"
      : project.visual === "infrastructure"
        ? "layers"
        : "code";
  return (
    <Link href={`/work/${project.slug}`} className="project-card" data-reveal>
      <div className="project-card-top">
        <span className="project-card-symbol">
          <UiIcon name={symbol} size={28} />
        </span>
        <span className="project-card-number">
          {String(index + 1).padStart(2, "0")}
        </span>
        <ArrowIcon />
      </div>
      <h3>{project.title}</h3>
      <p className="project-card-summary">{project.summary}</p>
      <ul
        className="technology-list"
        aria-label={`${project.title} technologies`}
      >
        {project.stack.slice(0, 6).map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
    </Link>
  );
}
