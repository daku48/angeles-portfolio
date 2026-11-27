export default function Home() {
  return (
    <>
      <header className="nav-wrap">
        <nav className="nav" aria-label="Main">
          <a className="nav-brand" href="#home">Dirke Angeles</a>
          <div className="nav-links">
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#skills">Skills</a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section id="home" className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">{"Hello, I'm"}</p>
            <h1>Dirke Romaine D. Angeles</h1>
            <p className="hero-role">
              BSIT Student | Front-End Developer | UI/UX Designer
            </p>
            <p className="hero-description">
              {"I'm"} a second-year Information Technology student at Holy Cross of
              Davao College.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore My Projects
              </a>
              <a className="button button-secondary" href="#resume">
                View Resume
              </a>
            </div>
          </div>

          <aside className="quick-facts" aria-label="Quick facts">
            <div className="profile-mark" aria-hidden="true">DA</div>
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
      </main>
    </>
  );
}