import Image from "next/image";
import Link from "next/link";
import { ChromeStudy } from "@/components/chrome-study";
import { ArrowIcon, UiIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { ProjectShowcase } from "@/components/project-showcase";
import { ExpertiseTabs } from "@/components/expertise-tabs";
import { CopyEmail } from "@/components/contact-actions";
import { projects } from "@/lib/projects";

export default function Home() {
  const pitchmate = projects.find((project) => project.slug === "pitchmate")!;
  const relay = projects.find((project) => project.slug === "ai-support-desk")!;
  const fractol = projects.find((project) => project.slug === "fract-ol")!;
  return (
    <>
      <section className="hero page-width" aria-labelledby="hero-title">
        <div className="hero-topline">
          <p className="eyebrow">Full-stack software engineer</p>
          <a className="availability" href="#contact">
            <span className="status-dot" />
            Open to internships &amp; junior roles
            <ArrowIcon />
          </a>
        </div>
        <h1 id="hero-title">
          From interface
          <br />
          to <span>infrastructure.</span>
          <span className="hero-asterisk" aria-hidden="true">
            <UiIcon name="asterisk" size={72} nonScalingStroke={false} />
          </span>
        </h1>
        <div className="hero-bottom">
          <div className="hero-copy">
            <p className="hero-intro">
              Hi, I’m Ahmed.
              <span className="intro-rule" />
            </p>
            <p className="hero-description">
              I build full-stack applications, from user interfaces and APIs to
              databases and deployment. With a growing focus on AI that connects
              people to useful information.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                Explore my work
                <ArrowIcon direction="down" />
              </a>
              <a className="text-link" href="mailto:ahmmadammisse@gmail.com">
                Let’s talk
                <ArrowIcon />
              </a>
            </div>
            <p className="hero-location">
              <UiIcon name="location" size={15} />
              1337 Khouribga · Based in Morocco
            </p>
          </div>
          <div className="hero-visual">
            <ChromeStudy />
          </div>
        </div>
        <div className="hero-footnote">
          <span>Interfaces with purpose. Systems with depth.</span>
          <span>
            Scroll to explore
            <ArrowIcon direction="down" />
          </span>
        </div>
      </section>

      <section
        id="work"
        className="work-section page-width"
        aria-labelledby="work-title"
      >
        <SectionHeading index="01" title="Selected work" id="work-title">
          <p>Applications, experiments, and the systems underneath.</p>
          <span className="mono">2025 — 2026</span>
        </SectionHeading>
        <ProjectShowcase project={pitchmate} index="01" />
        <ProjectShowcase project={relay} index="02" />
        <article className="fractal-project" data-reveal>
          <div className="fractal-copy">
            <p className="eyebrow">03 / Graphics programming</p>
            <h3>
              Small equations.
              <br />
              <span>Infinite worlds.</span>
            </h3>
            <p>{fractol.summary}</p>
            <ul className="technology-list">
              <li>C</li>
              <li>MiniLibX</li>
              <li>Complex numbers</li>
            </ul>
            <Link className="line-link" href="/work/fract-ol">
              Explore Fract-ol
              <ArrowIcon />
            </Link>
          </div>
          <Link
            href="/work/fract-ol"
            className="fractal-preview"
            aria-label="Explore Fract-ol and play the original application recording"
          >
            <Image
              src="/images/fractol-still.webp"
              alt="Julia set rendered in the original C and MiniLibX application"
              width={600}
              height={628}
              sizes="(max-width: 700px) 90vw, 600px"
            />
            <span className="fractal-caption">
              z → z² + c
              <span>
                View the experiment
                <ArrowIcon />
              </span>
            </span>
          </Link>
        </article>
        <div className="systems-heading" data-reveal>
          <div>
            <p className="eyebrow">Beneath the interface</p>
            <h3>Closer to the machine.</h3>
          </div>
          <p>
            The foundations: containers,
            <br />
            processes, and network connections.
          </p>
        </div>
        <div className="systems-index">
          {projects.slice(3).map((project, index) => (
            <Link
              href={`/work/${project.slug}`}
              key={project.slug}
              className="system-row"
              data-reveal
            >
              <span className="system-index">0{index + 4}</span>
              <div className="system-title">
                <h4>{project.title}</h4>
                <p>{project.category}</p>
              </div>
              <p className="system-summary">{project.summary}</p>
              <span className="system-stack">
                {project.stack.slice(0, 2).join(" / ")}
              </span>
              <span className="circle-arrow">
                <ArrowIcon />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section
        id="about"
        className="about-section"
        aria-labelledby="about-title"
      >
        <div className="page-width">
          <SectionHeading
            index="02"
            title="A little more human"
            id="about-title"
          >
            <p>The person behind the pull requests.</p>
          </SectionHeading>
          <div className="about-grid" data-reveal>
            <div className="about-title">
              <p className="eyebrow">Engineer. Student. Always curious.</p>
              <h3>
                Understanding
                <br />
                the whole
                <br />
                <span>picture.</span>
              </h3>
              <div className="education">
                <span className="education-mark" aria-hidden="true">
                  1337
                </span>
                <p>
                  1337 Khouribga
                  <span>
                    Computer Science
                    <br />
                    2024 — Present
                  </span>
                </p>
              </div>
            </div>
            <div className="about-content">
              <p className="about-lead">
                Good software starts with understanding how the pieces connect.
              </p>
              <p>
                I’m Ahmed Ammisse, a software engineer and computer science
                student at 1337 in Morocco. I work across frontend interfaces,
                backend services, and databases, and I’m deepening my AI
                engineering skills through retrieval-augmented generation.
              </p>
              <p>
                My path started close to the machine: parsing commands in C,
                handling sockets in C++, and connecting isolated services. That
                foundation shapes the way I build web applications today.
              </p>
              <p>
                I’m looking for an internship or junior engineering role where I
                can contribute across the stack, ask useful questions, and keep
                learning.
              </p>
              <div className="about-details">
                <div>
                  <span>Based in</span>
                  <p>Morocco</p>
                </div>
                <div>
                  <span>Languages</span>
                  <p>Arabic · English · French</p>
                </div>
              </div>
              <a className="line-link" href="/ahmed_resume.pdf" download>
                My background, on one page
                <ArrowIcon direction="down" />
              </a>
            </div>
          </div>
          <div className="expertise-heading" data-reveal>
            <p className="eyebrow">How I work across the stack</p>
            <h3>
              Different layers.
              <br />
              <span>One connected system.</span>
            </h3>
            <p>Select a layer to look a little deeper.</p>
          </div>
          <ExpertiseTabs />
        </div>
      </section>

      <section
        id="contact"
        className="contact-section page-width"
        aria-labelledby="contact-title"
      >
        <div className="contact-topline" data-reveal>
          <p className="eyebrow">
            <span className="section-index">03</span>Have something in mind?
          </p>
          <span className="availability">
            <span className="status-dot" />
            Let’s build something together
          </span>
        </div>
        <h2 id="contact-title" data-reveal>
          Good things start
          <br />
          with{" "}
          <a href="mailto:ahmmadammisse@gmail.com">
            a conversation
            <ArrowIcon />
          </a>
          .
        </h2>
        <div className="contact-bottom" data-reveal>
          <div className="contact-email">
            <a href="mailto:ahmmadammisse@gmail.com">ahmmadammisse@gmail.com</a>
            <CopyEmail />
          </div>
          <div className="contact-links">
            <a
              href="https://github.com/Nufestus"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <ArrowIcon />
            </a>
            <a
              href="https://www.linkedin.com/in/ammisse/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
              <ArrowIcon />
            </a>
            <a href="/ahmed_resume.pdf" download>
              Résumé
              <ArrowIcon direction="down" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
