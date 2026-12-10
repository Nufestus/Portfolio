import { ThemeToggle } from "@/components/theme-toggle";
import { Reveal } from "@/components/reveal";
import { SystemArt } from "@/components/system-art";
import { ProjectArt } from "@/components/project-art";
import { projects } from "@/lib/projects";

function Arrow() {
  return (
    <span className="arrow" aria-hidden="true">
      ↗
    </span>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-shell">
        <header className="header">
          <a className="wordmark" href="#" aria-label="Ahmed Ammisse, home">
            aa<span>.</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">
              Contact <Arrow />
            </a>
          </nav>
          <div className="header-tools">
            <span className="location">BASED IN MOROCCO</span>
            <ThemeToggle />
          </div>
        </header>
        <main id="main">
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="eyebrow introduction">
                <span className="tiny-line" />
                AHMED AMMISSE <span className="intro-divider">/</span> SOFTWARE
                DEVELOPER
              </p>
              <h1 id="hero-title">
                Good software.
                <br />
                From the <em>inside out.</em>
              </h1>
              <p className="hero-description">
                I build full-stack applications with a systems mindset.
                <br className="desktop-break" /> From the interface you see to
                the infrastructure you don’t.
              </p>
              <div className="hero-actions">
                <a className="button-primary" href="#work">
                  Explore my work <span aria-hidden="true">↓</span>
                </a>
                <a className="text-link" href="/ahmed_resume.pdf" download>
                  Download résumé <span aria-hidden="true">↓</span>
                </a>
              </div>
              <p className="availability">
                <span className="status-dot" />
                Open to internships &amp; junior developer roles
              </p>
            </div>
            <SystemArt />
            <div className="hero-bottom">
              <span>FULL-STACK DEVELOPMENT · SYSTEMS THINKING</span>
              <a href="#work">
                SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
              </a>
            </div>
          </section>

          <section
            id="work"
            className="work-section"
            aria-labelledby="work-title"
          >
            <Reveal>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">01 / SELECTED WORK</p>
                  <h2 id="work-title">
                    Built to understand.
                    <br />
                    <em>Made to work.</em>
                  </h2>
                </div>
                <p>
                  A selection of applications, infrastructure,
                  <br className="desktop-break" /> and the systems beneath them.
                </p>
              </div>
            </Reveal>
            <div className="project-index">
              {projects.map((project) => (
                <Reveal key={project.number}>
                  <article className="project">
                    <div className="project-number">{project.number}</div>
                    <div className="project-copy">
                      <div className="project-meta">
                        <span>{project.category}</span>
                        <span>{project.date}</span>
                      </div>
                      <h3>
                        {project.title}
                        <span className="project-status">
                          <span />
                          {project.status}
                        </span>
                      </h3>
                      <p className="project-description">
                        {project.description}
                      </p>
                      <ul className="stack" aria-label="Technologies">
                        {project.stack.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>
                      <details className="project-details">
                        <summary>
                          Explore the build{" "}
                          <span className="details-arrow" aria-hidden="true">
                            ↗
                          </span>
                        </summary>
                        <div className="detail-content">
                          <h4>The problem</h4>
                          <p>{project.problem}</p>
                          <h4>My contribution</h4>
                          <p>{project.ownership}</p>
                          <h4>System architecture</h4>
                          <ol className="architecture-flow">
                            {project.architecture.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                          <p>{project.note}</p>
                          <h4>Outcome</h4>
                          <p>{project.outcome}</p>
                          {"href" in project && (
                            <a
                              className="text-link"
                              href={project.href}
                              target="_blank"
                              rel="noreferrer"
                            >
                              View source on GitHub <Arrow />
                            </a>
                          )}
                        </div>
                      </details>
                    </div>
                    <ProjectArt kind={project.kind} />
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="work-footnote">
              <span aria-hidden="true">↳</span> Different layers. The same
              curiosity about how things work.
            </p>
          </section>

          <section
            id="about"
            className="about-section"
            aria-labelledby="about-title"
          >
            <Reveal>
              <div className="about-grid">
                <div>
                  <p className="eyebrow">02 / THE PERSON BEHIND THE CODE</p>
                  <h2 id="about-title">
                    Curious by nature.
                    <br />
                    <em>Engineer by practice.</em>
                  </h2>
                  <div className="education-mark">
                    <span className="school-number">1337</span>
                    <div>
                      KHOURIBGA, MOROCCO
                      <br />
                      <span>Computer science · 2024 — Present</span>
                    </div>
                  </div>
                </div>
                <div className="about-copy">
                  <p>
                    I’m Ahmed, a software engineering student at 1337. I learn
                    by building, taking things apart, and understanding what
                    makes them work.
                  </p>
                  <p>
                    My projects move between web applications and lower-level
                    systems: connecting a React interface to a relational data
                    model, writing a shell in C, or getting containers to work
                    together. I like seeing the whole picture.
                  </p>
                  <p>
                    I’m looking for a team where I can contribute, ask good
                    questions, and keep growing. I’m also interested in
                    technology that supports a more sustainable future.
                  </p>
                  <div className="languages">
                    <span>I SPEAK</span>
                    <p>
                      Arabic <span>·</span> English <span>·</span> French
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          <section
            id="contact"
            className="contact-section"
            aria-labelledby="contact-title"
          >
            <Reveal>
              <div className="contact-top">
                <p className="eyebrow">03 / WHAT’S NEXT?</p>
                <p className="availability">
                  <span className="status-dot" />
                  Let’s build something useful.
                </p>
              </div>
              <div className="contact-grid">
                <h2 id="contact-title">
                  Good work starts
                  <br />
                  with a <em>conversation.</em>
                </h2>
                <div className="contact-copy">
                  <p>
                    Have an internship, a junior role,
                    <br />
                    or a problem worth solving?
                  </p>
                  <a
                    className="contact-link"
                    href="mailto:ahmmadammisse@gmail.com"
                  >
                    Let’s talk <Arrow />
                  </a>
                  <a
                    className="email-link"
                    href="mailto:ahmmadammisse@gmail.com"
                  >
                    ahmmadammisse@gmail.com
                  </a>
                </div>
              </div>
            </Reveal>
          </section>
        </main>
        <footer className="footer">
          <a className="footer-name" href="#">
            Ahmed Ammisse<span>© 2026</span>
          </a>
          <p>Built with care. From Morocco.</p>
          <div>
            <a
              href="https://www.linkedin.com/in/ammisse/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <Arrow />
            </a>
            <a href="/ahmed_resume.pdf" target="_blank" rel="noreferrer">
              Résumé <Arrow />
            </a>
            <a className="back-top" href="#" aria-label="Back to top">
              ↑
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
