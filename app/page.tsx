import ProfilePhoto from "./components/profile-photo";
import SectionNavigation from "./components/section-navigation";

export default function Home() {
  return (
    <>
      <header className="nav-wrap">
        <SectionNavigation />
      </header>

      <main id="main">
        <section id="home" className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">{"Hello, I'm"}</p>
            <h1>Dirke Romaine D. Angeles</h1>
            <p className="hero-role">
              BSIT Student | Front-End Developer | UI/UX Designer | Aspiring
              Back-End Developer
            </p>
            <p className="hero-description">
              I&apos;m a second-year Information Technology student at Holy
              Cross of Davao College. I build responsive websites with HTML,
              CSS, and JavaScript, and I plan interfaces in Figma and Miro
              before coding them. I&apos;m still growing, and I&apos;m working
              toward stronger back-end skills.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore My Projects
              </a>
            </div>
          </div>

          <aside className="quick-facts" aria-label="Quick facts">
            <ProfilePhoto />
            <dl>
              <div>
                <dt>Program</dt>
                <dd>BSIT, Second Year</dd>
              </div>
              <div>
                <dt>School</dt>
                <dd>Holy Cross of Davao College</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Front-End Web Development</dd>
              </div>
              <div>
                <dt>Certified</dt>
                <dd>Computer Systems Servicing NC II</dd>
              </div>
            </dl>
          </aside>
        </section>
        <section id="about" className="section">
          <h2>About</h2>
        </section>
        <section id="skills" className="section">
          <h2>Skills</h2>
        </section>
        <section id="projects" className="section">
          <h2>Projects</h2>
        </section>
        <section id="contact" className="section">
          <h2>Contact</h2>
        </section>
      </main>
    </>
  );
}
