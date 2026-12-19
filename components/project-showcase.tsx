import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ArrowIcon } from "./icons";

const previews = {
  pitch: {
    src: "/images/pitchmate-home.webp",
    alt: "The actual PitchMate football platform homepage",
    width: 1440,
    height: 1000,
    label: "Team sport. Connected.",
    detail: "A platform for the next match.",
    tags: ["Next.js", "Express", "PostgreSQL", "Docker"],
  },
  relay: {
    src: "/images/relay-login.webp",
    alt: "The actual Relay customer support sign-in page",
    width: 680,
    height: 540,
    label: "Support, with context.",
    detail: "Customer questions meet company knowledge.",
    tags: ["Next.js", "TypeScript", "RAG", "Prisma"],
  },
};

export function ProjectShowcase({
  project,
  index,
}: {
  project: Project;
  index: string;
}) {
  const preview = previews[project.visual as keyof typeof previews];
  if (!preview) return null;
  return (
    <article
      className={`project-showcase showcase-${project.visual}`}
      data-reveal
    >
      <Link
        className={`project-preview ${project.visual === "pitch" ? "pitchmate" : "relay"}-preview`}
        href={`/work/${project.slug}`}
        aria-label={`Explore the ${project.title} case study`}
      >
        <div className="preview-topline">
          <span>
            {index} / {project.category}
          </span>
          <span>{project.date}</span>
        </div>
        <div className="preview-editorial">
          <p>{preview.label}</p>
          <span>{preview.detail}</span>
        </div>
        <div className="preview-image">
          <Image
            src={preview.src}
            alt={preview.alt}
            width={preview.width}
            height={preview.height}
            sizes="(max-width: 700px) 90vw, 1100px"
          />
        </div>
        <span className="preview-open">
          <ArrowIcon />
          <span className="sr-only">Open case study</span>
        </span>
      </Link>
      <div className="project-information">
        <div>
          <p className="eyebrow">
            {project.visual === "pitch"
              ? "The full-stack platform"
              : "The AI application"}
          </p>
          <h3>
            <Link href={`/work/${project.slug}`}>
              {project.title}
              <ArrowIcon />
            </Link>
          </h3>
          <ul
            className="technology-list"
            aria-label={`${project.title} technologies`}
          >
            {preview.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="project-summary">{project.summary}</p>
          <p className="project-contribution">{project.contribution}</p>
          <Link href={`/work/${project.slug}`} className="line-link">
            Inside the project
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </article>
  );
}
