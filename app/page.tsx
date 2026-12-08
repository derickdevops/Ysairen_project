import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  Compass,
  Layers3,
  UsersRound,
  Network,
  Waypoints,
  ChartNoAxesCombined,
  Mail,
  Link as Linkedin,
  MapPin,
  Plus,
} from "lucide-react";
import { profile, links } from "@/data/profile";
import { Navigation } from "@/components/navigation";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";

const expertiseIcons = [
  Compass,
  Layers3,
  UsersRound,
  Network,
  Waypoints,
  ChartNoAxesCombined,
];
const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="eyebrow">{children}</p>
);

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <Image
            className="hero-image"
            src="/images/workspace.jpg"
            alt="Light-filled contemporary office with natural materials and greenery"
            fill
            priority
            sizes="100vw"
            quality={90}
          />
          <div className="hero-wash" />
          <div className="hero-content container">
            <Reveal>
              <Label>
                Leadership <span className="gold-dot" /> Strategy{" "}
                <span className="gold-dot" /> Excellence
              </Label>
              <h1 id="hero-title">
                Ysairen
                <br />
                <em>Wendy</em>
                <span className="hero-period">.</span>
              </h1>
              <p className="hero-role">GENERAL MANAGER</p>
              <p className="hero-statement">
                Leading with Vision.
                <br />
                Managing with Purpose.
              </p>
              <p className="hero-description">{profile.introduction}</p>
              <div className="hero-actions">
                <a href="#about" className="button">
                  Discover My Journey
                </a>
                <a href="#contact" className="text-link">
                  Let&apos;s Connect
                </a>
              </div>
            </Reveal>
          </div>
          <div className="hero-bottom container">
            <a href="#about" className="scroll-link">
              <ArrowDown size={17} /> A little further, a little deeper
            </a>
            <span>A PEOPLE-FIRST PERSPECTIVE</span>
          </div>
        </section>

        <div className="manifesto-band">
          <span>Clarity in vision.</span>
          <span>Purpose in action.</span>
          <span>People at the heart.</span>
        </div>

        <section
          id="about"
          className="section container about"
          aria-labelledby="about-title"
        >
          <Reveal className="portrait-column">
            <div className="portrait-area">
              {profile.portrait ? (
                <Image
                  src={profile.portrait}
                  alt="Ysairen Wendy"
                  fill
                  sizes="(max-width: 760px) 90vw, 40vw"
                />
              ) : (
                <>
                  <span className="portrait-monogram">yw</span>
                  <span className="portrait-note">PORTRAIT FORTHCOMING</span>
                </>
              )}
            </div>
            <div className="portrait-caption">
              <span>Ysairen Wendy</span>
              <span>Purpose. People. Possibility.</span>
            </div>
          </Reveal>
          <Reveal className="about-copy">
            <Label>A personal introduction</Label>
            <h2 id="about-title">
              The Woman Behind
              <br />
              the <em>Leadership</em>
            </h2>
            <p className="section-intro">
              Driven by purpose. Inspired by people.
              <br />
              Committed to excellence.
            </p>
            <p>{profile.biography}</p>
            <details className="biography-more">
              <summary className="text-link">
                More About Me <Plus size={16} />
              </summary>
              <p>{profile.biographyDetail}</p>
              <p className="placeholder-note">
                Personal biography awaiting review and verified details.
              </p>
            </details>
            <div className="signature">Ysairen Wendy</div>
            <p className="signature-label">
              A thoughtful approach. A shared ambition.
            </p>
          </Reveal>
        </section>

        <section
          id="expertise"
          className="section expertise-section"
          aria-labelledby="expertise-title"
        >
          <div className="container">
            <Reveal className="section-heading">
              <div>
                <Label>Perspective into practice</Label>
                <h2 id="expertise-title">
                  What I Bring
                  <br />
                  to the <em>Table</em>
                </h2>
              </div>
              <p>
                A considered balance of strategic thinking,
                <br className="desktop-break" /> operational focus, and human
                connection.
                <span className="placeholder-note">
                  Professional positioning, awaiting profile verification.
                </span>
              </p>
            </Reveal>
            <div className="expertise-grid">
              {profile.expertise.map((item, index) => {
                const Icon = expertiseIcons[index];
                return (
                  <Reveal className="expertise-item" key={item.title}>
                    <Icon strokeWidth={1.2} size={32} />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="experience"
          className="section container journey"
          aria-labelledby="experience-title"
        >
          <Reveal className="journey-intro">
            <Label>The professional journey</Label>
            <h2 id="experience-title">
              A Journey of
              <br />
              Growth and
              <br />
              <em>Leadership</em>
            </h2>
            <p>
              Every chapter adds perspective.
              <br />
              Every experience shapes what comes next.
            </p>
            <span className="placeholder-note">
              Career details will be added once verified.
            </span>
          </Reveal>
          <div className="timeline">
            {profile.journey.map((item) => (
              <Reveal className="timeline-item" key={item.category}>
                <span className="timeline-dot" />
                <Label>{item.category}</Label>
                <h3>{item.title}</h3>
                <p className="timeline-meta">
                  {item.organization} <span>/</span> {item.dates}
                </p>
                <p>{item.description}</p>
                <details>
                  <summary>
                    Responsibilities &amp; achievements <Plus size={15} />
                  </summary>
                  <p>{item.responsibilities}</p>
                  <p>{item.achievements}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </section>

        <section
          id="leadership"
          className="section leadership"
          aria-labelledby="leadership-title"
        >
          <div className="container">
            <Reveal className="leadership-heading">
              <Label>A belief that guides the work</Label>
              <span className="quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <h2 id="leadership-title">
                Leadership Is About
                <br />
                Creating <em>Possibilities.</em>
              </h2>
              <p>
                Great leadership is not simply about managing tasks. It is about
                empowering people, inspiring progress, and creating meaningful
                impact.
              </p>
              <span className="quote-signature">Ysairen Wendy</span>
            </Reveal>
            <div className="principles">
              {profile.principles.map((item) => (
                <Reveal key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="portfolio"
          className="section container"
          aria-labelledby="portfolio-title"
        >
          <Reveal className="section-heading">
            <div>
              <Label>Ideas. Action. Impact.</Label>
              <h2 id="portfolio-title">
                Turning Vision
                <br />
                Into <em>Results</em>
              </h2>
            </div>
            <p>
              Space for the work that makes a difference.
              <span className="placeholder-note">
                Illustrative project themes. Case studies forthcoming.
              </span>
            </p>
          </Reveal>
          <div className="project-grid">
            {profile.projects.map((project) => (
              <Reveal className="project" key={project.title}>
                <div className="project-image">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 760px) 92vw, 30vw"
                  />
                  <span>CASE STUDY FORTHCOMING</span>
                </div>
                <Label>{project.category}</Label>
                <h3>{project.title}</h3>
                <details>
                  <summary className="text-link">
                    Explore project outline <Plus size={17} />
                  </summary>
                  <div className="project-details">
                    <p>
                      {project.organization}
                      <br />
                      {project.role}
                    </p>
                    <h4>Challenge</h4>
                    <p>{project.challenge}</p>
                    <h4>Approach</h4>
                    <p>{project.actions}</p>
                    <h4>Outcome</h4>
                    <p>{project.outcome}</p>
                    <p className="project-skills">
                      {project.skills.join(" / ")}
                    </p>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section values" aria-labelledby="values-title">
          <div className="container values-layout">
            <Reveal>
              <Label>The foundations</Label>
              <h2 id="values-title">
                The Values That
                <br />
                Define My <em>Approach</em>
              </h2>
              <p>
                Not simply words.
                <br />A way of showing up, every day.
              </p>
            </Reveal>
            <div className="values-list">
              {profile.values.map((value) => (
                <Reveal key={value}>
                  <span>{value}</span>
                  <span className="value-mark" aria-hidden="true">
                    +
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="section container contact"
          aria-labelledby="contact-title"
        >
          <Reveal>
            <Label>The next conversation</Label>
            <h2 id="contact-title">
              Let&apos;s Build
              <br />
              Something
              <br />
              <em>Meaningful.</em>
            </h2>
            <p>
              New perspectives. Shared ambitions.
              <br />
              The possibility of something good.
            </p>
            <div className="contact-details">
              {profile.email ? (
                <a href={`mailto:${profile.email}`}>
                  <Mail size={18} />
                  {profile.email}
                </a>
              ) : (
                <p>
                  <Mail size={18} />
                  Professional email forthcoming
                </p>
              )}
              {profile.linkedin ? (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={18} />
                  Connect on LinkedIn
                </a>
              ) : (
                <p>
                  <Linkedin size={18} />
                  LinkedIn profile forthcoming
                </p>
              )}
              <p>
                <MapPin size={18} />
                {profile.location || "Location to be added"}
              </p>
            </div>
          </Reveal>
          <Reveal>
            <ContactForm />
          </Reveal>
        </section>
      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <a className="wordmark" href="#home">
              Ysairen Wendy<span>GENERAL MANAGER</span>
            </a>
            <p>
              Leading with vision.
              <br />
              Always, with purpose.
            </p>
            <a
              href="#home"
              className="icon-button back-to-top"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={21} />
            </a>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            {links.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`}>
                {link}
              </a>
            ))}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            )}
            {profile.email && <a href={`mailto:${profile.email}`}>Email</a>}
          </nav>
          <div className="footer-bottom">
            <span>
              &copy; {new Date().getFullYear()} Ysairen Wendy. All rights
              reserved.
            </span>
            <span>Thoughtfully led. Purposefully built.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
