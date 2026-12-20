import { ChromeStudy } from "@/components/chrome-study";
import { ArrowIcon, UiIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { ExpertiseTabs } from "@/components/expertise-tabs";
import { CopyEmail } from "@/components/contact-actions";
import { projects } from "@/lib/projects";

export default function Home() {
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
          Ahmed
          <br />
          <span>Ammisse.</span>
        </h1>
        <div className="hero-bottom">
          <div className="hero-copy">
            <p className="hero-description">
              Web applications, APIs, and AI tools built with TypeScript, React,
              and Node.js.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                Projects
                <ArrowIcon direction="down" />
              </a>
              <a className="text-link" href="mailto:ahmmadammisse@gmail.com">
                Email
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
      </section>

      <section
        id="work"
        className="work-section page-width"
        aria-labelledby="work-title"
      >
        <SectionHeading index="01" title="Projects" id="work-title" />
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section
        id="about"
        className="about-section"
        aria-labelledby="about-title"
      >
        <div className="page-width">
          <SectionHeading index="02" title="About" id="about-title" />
          <div className="about-grid" data-reveal>
            <div className="about-title">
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
              <p>
                I study computer science at 1337 Khouribga. My projects cover
                web development, AI applications, and systems programming in C
                and C++.
              </p>
              <p>I’m looking for an internship or junior engineering role.</p>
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
                Download résumé
                <ArrowIcon direction="down" />
              </a>
            </div>
          </div>
          <div id="skills" className="expertise-heading" data-reveal>
            <h3>Skills</h3>
          </div>
          <ExpertiseTabs />
        </div>
      </section>

      <section
        id="contact"
        className="contact-section page-width"
        aria-labelledby="contact-title"
      >
        <SectionHeading index="03" title="Contact" id="contact-title" />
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
