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
        <section id="about" className="section about-section">
          <div className="section-heading">
            <p className="eyebrow">About</p>
            <h2>About Me</h2>
          </div>
          <div className="about-grid">
            <article className="about-card">
              <h3>Education</h3>
              <p>
                I&apos;m in my second year of the BSIT program at Holy Cross
                of Davao College. My coursework includes web development,
                human-computer interaction, programming, and UI/UX. I
                completed Senior High School in Computer Systems Servicing at
                F. Bustamante National High School from 2023 to 2025.
              </p>
            </article>
            <article className="about-card">
              <h3>Focus Areas</h3>
              <p>
                I focus on front-end development, turning designs into clean,
                responsive pages. I&apos;m building entry-level UI/UX skills
                through wireframes and prototypes, and I&apos;m learning
                back-end development.
              </p>
            </article>
            <article className="about-card">
              <h3>Learning &amp; Problem Solving</h3>
              <p>
                I learn through coursework and building. I plan the layout
                first, then code and refine it, aiming for clean layouts,
                consistent branding, and simple navigation.
              </p>
            </article>
            <article className="about-card">
              <h3>Where I&apos;m Headed</h3>
              <p>
                I want to strengthen my front-end and design skills, deepen my
                JavaScript knowledge, and add back-end skills so I can build
                complete web applications. I&apos;m open to learning on real
                team projects.
              </p>
            </article>
          </div>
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
