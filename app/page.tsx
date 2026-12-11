import Image from "next/image";
import Link from "next/link";
import { ChromeStudy } from "@/components/chrome-study";
import { projects } from "@/lib/projects";

export default function Home() {
  const pitchmate = projects[0];
  const relay = projects[1];
  const fractol = projects[2];
  return (
    <>
      <section className="hero page-width" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-name">Ahmed Ammisse</p>
          <h1 id="hero-title">
            AI
            <br />
            Software
            <br />
            <span>Engineer.</span>
          </h1>
          <p className="hero-description">
            I build full-stack applications and RAG document pipelines,
            connecting user interfaces, APIs, and company knowledge.
          </p>
          <a className="line-link hero-link" href="#work">
            Selected work <span aria-hidden="true">↓</span>
          </a>
        </div>
        <ChromeStudy />
      </section>

      <section
        id="work"
        className="work-section page-width"
        aria-labelledby="work-title"
      >
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <span className="muted">2025 — 2026</span>
        </div>
        <article className="featured-project">
          <Link
            className="project-preview pitchmate-preview"
            href="/work/pitchmate"
            aria-label="Explore PitchMate, a full-stack football platform"
          >
            <Image
              src="/images/pitchmate-home.webp"
              alt="PitchMate's actual football platform homepage"
              width={1440}
              height={1000}
              sizes="(max-width: 700px) 100vw, 1200px"
            />
          </Link>
          <div className="project-information">
            <div>
              <h3>
                <Link href="/work/pitchmate">
                  {pitchmate.title}
                  <span aria-hidden="true">↗</span>
                </Link>
              </h3>
              <p className="project-type">Full-stack football platform</p>
              <p className="stack-line">
                Next.js · Express.js · PostgreSQL · Prisma · Docker
              </p>
            </div>
            <div>
              <p className="project-summary">{pitchmate.summary}</p>
              <p className="project-contribution">{pitchmate.contribution}</p>
              <Link className="line-link" href="/work/pitchmate">
                Explore the project <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </article>
        <article className="featured-project relay-project">
          <Link
            className="project-preview relay-preview"
            href="/work/ai-support-desk"
            aria-label="Explore AI Support Desk"
          >
            <Image
              src="/images/relay-login.webp"
              alt="The actual Relay customer support application sign-in form"
              width={680}
              height={540}
              sizes="(max-width: 700px) 100vw, 1200px"
            />
          </Link>
          <div className="project-information">
            <div>
              <h3>
                <Link href="/work/ai-support-desk">
                  {relay.title}
                  <span aria-hidden="true">↗</span>
                </Link>
              </h3>
              <p className="project-type">Customer support application</p>
              <p className="stack-line">
                Next.js · Express.js · PostgreSQL · RAG · Docker
              </p>
            </div>
            <div>
              <p className="project-summary">{relay.summary}</p>
              <p className="project-contribution">{relay.contribution}</p>
              <Link className="line-link" href="/work/ai-support-desk">
                Explore the project <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </article>
        <article className="fractal-project">
          <div className="fractal-copy">
            <p className="project-type">Graphics programming / C</p>
            <h3>
              <Link href="/work/fract-ol">
                Fract-ol <span aria-hidden="true">↗</span>
              </Link>
            </h3>
            <p className="project-summary">{fractol.summary}</p>
            <p className="project-contribution">{fractol.contribution}</p>
            <Link className="line-link" href="/work/fract-ol">
              Watch the application <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <Link
            href="/work/fract-ol"
            className="fractal-preview"
            aria-label="View the original Fract-ol application recording"
          >
            <Image
              src="/images/fractol-still.webp"
              alt="Julia fractal from the original C and MiniLibX application"
              width={600}
              height={628}
              sizes="(max-width: 700px) 100vw, 550px"
            />
          </Link>
        </article>
        <div className="systems-heading">
          <h3>Systems &amp; infrastructure</h3>
        </div>
        <div className="systems-index">
          {projects.slice(3).map((project) => (
            <article key={project.slug} className="system-row">
              <div>
                <h4>
                  <Link href={`/work/${project.slug}`}>{project.title}</Link>
                </h4>
                <p className="stack-line">
                  {project.stack.slice(0, 3).join(" · ")}
                </p>
              </div>
              <p>{project.summary}</p>
              <Link
                className="project-row-link"
                href={`/work/${project.slug}`}
                aria-label={`Explore ${project.title}`}
              >
                <span>View project</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section
        id="about"
        className="about-section"
        aria-labelledby="about-title"
      >
        <div className="page-width about-grid">
          <div>
            <h2 id="about-title">About</h2>
            <p className="education">
              1337 Khouribga
              <br />
              <span>Computer Science · 2024 — Present</span>
            </p>
          </div>
          <div className="about-content">
            <p className="about-lead">
              I’m Ahmed, an AI software engineer and computer science student at
              1337 in Morocco. My work combines full-stack development with
              retrieval-augmented generation (RAG).
            </p>
            <p>
              My work moves between web applications and lower-level systems:
              connecting a React interface to a relational database,
              implementing a shell in C, or making isolated services work
              together.
            </p>
            <p>
              I’m looking for an internship or junior engineering role where I
              can contribute across the stack. Outside of software, I’m
              interested in sustainable technology and responsible innovation.
            </p>
            <dl className="expertise">
              <div>
                <dt>AI &amp; RAG</dt>
                <dd>Document loading, tokenization, chunking, RAG pipelines</dd>
              </div>
              <div>
                <dt>Frontend</dt>
                <dd>React, Next.js, TypeScript, JavaScript</dd>
              </div>
              <div>
                <dt>Backend &amp; data</dt>
                <dd>Node.js, Express.js, REST APIs, PostgreSQL, Prisma</dd>
              </div>
              <div>
                <dt>Systems</dt>
                <dd>C, C++, Unix, sockets, process management</dd>
              </div>
              <div>
                <dt>Infrastructure</dt>
                <dd>Docker, Docker Compose, Linux, Git</dd>
              </div>
            </dl>
            <p className="languages">Arabic · English · French</p>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="contact-section page-width"
        aria-labelledby="contact-title"
      >
        <h2 id="contact-title">Get in touch.</h2>
        <div className="contact-content">
          <a className="email-link" href="mailto:ahmmadammisse@gmail.com">
            ahmmadammisse@gmail.com <span aria-hidden="true">↗</span>
          </a>
          <div className="contact-links">
            <a
              className="line-link"
              href="https://github.com/Nufestus"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              className="line-link"
              href="https://www.linkedin.com/in/ammisse/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a className="line-link" href="/ahmed_resume.pdf" download>
              Download résumé <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
