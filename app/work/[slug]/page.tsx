import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Architecture } from "@/components/architecture";
import { ProjectRecording } from "@/components/project-recording";
import { featuredProjects, projects } from "@/lib/projects";
import { ArrowIcon } from "@/components/icons";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((project) => project.slug === slug);
  return { title: project?.title, description: project?.summary };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((project) => project.slug === slug);
  if (!project) notFound();
  const nextProject =
    featuredProjects[
      (featuredProjects.indexOf(project) + 1) % featuredProjects.length
    ];
  return (
    <div className="case-page page-width">
      <Link className="line-link back-link" href="/#work">
        <ArrowIcon direction="left" /> Selected work
      </Link>
      <div className="case-heading" data-reveal>
        <p className="project-type">{project.category}</p>
        <h1>{project.title}</h1>
        <p className="case-introduction">{project.summary}</p>
      </div>
      <dl className="case-metadata">
        <div>
          <dt>My role</dt>
          <dd>
            {project.role ??
              (project.category === "Full-stack application"
                ? "Frontend & backend engineering"
                : project.category)}
          </dd>
        </div>
        <div>
          <dt>Year</dt>
          <dd>{project.date}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{project.status}</dd>
        </div>
        {project.source && (
          <div>
            <dt>Source</dt>
            <dd>
              <a
                className="line-link"
                href={project.source}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowIcon />
              </a>
            </dd>
          </div>
        )}
      </dl>
      {project.visual === "pitch" ? (
        <figure className="case-visual">
          <div className="project-preview pitchmate-preview">
            <Image
              src="/images/pitchmate-home.webp"
              alt="The actual PitchMate football platform homepage"
              width={1440}
              height={1000}
              sizes="(max-width:700px) 100vw, 1200px"
              priority
            />
          </div>
          <figcaption>PitchMate · application homepage</figcaption>
        </figure>
      ) : project.visual === "relay" ? (
        <figure className="case-visual">
          <div className="project-preview relay-preview">
            <Image
              src="/images/relay-login.webp"
              alt="Relay's actual sign-in interface"
              width={680}
              height={540}
              sizes="(max-width:700px) 100vw, 1200px"
              priority
            />
          </div>
          <figcaption>Relay · account sign-in</figcaption>
        </figure>
      ) : project.visual === "judge" ? (
        <figure className="case-visual">
          <div className="project-preview judge-preview">
            <Image
              src="/images/ai-judge-arena.webp"
              alt="PrompTrial's task field, two prompt editors, and Run Battle control"
              width={1440}
              height={900}
              sizes="(max-width:700px) 100vw, 1200px"
              priority
            />
          </div>
          <figcaption>PrompTrial · prompt comparison interface</figcaption>
        </figure>
      ) : project.visual === "fractol" ? (
        <ProjectRecording />
      ) : (
        <figure className="case-visual">
          <Architecture kind={project.visual} />
        </figure>
      )}
      <div className="case-body" data-reveal>
        <aside>
          <h2>Overview</h2>
          <p className="stack-line">{project.stack.join(" · ")}</p>
        </aside>
        <div>
          <p className="case-lead">{project.overview}</p>
          <section>
            <h2>My contribution</h2>
            <p>{project.contribution}</p>
          </section>
          {project.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </div>
      {(project.visual === "pitch" || project.visual === "judge") && (
        <figure className="case-visual case-architecture">
          <Architecture kind={project.visual} />
          <figcaption>
            {project.visual === "judge"
              ? "The Next.js interface polls the Express run API while candidate calls and the separate Judge progress."
              : "The Next.js interface, Express API, and Prisma/PostgreSQL data layer."}
          </figcaption>
        </figure>
      )}
      <div className="next-project" data-reveal>
        <span className="muted">Next project</span>
        <Link href={`/work/${nextProject.slug}`}>
          {nextProject.title}
          <ArrowIcon />
        </Link>
      </div>
    </div>
  );
}
