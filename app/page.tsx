import HeroBackgroundVideo from "./components/hero-background-video";
import ProfilePhoto from "./components/profile-photo";
import TypewriterLoadingScreen from "./components/typewriter-loading-screen";
import ProjectGallery from "./components/project-gallery";
import ProjectScreenshot from "./components/project-screenshot";
import SectionNavigation from "./components/section-navigation";

type Project = {
  number: string;
  title: string;
  image?: string;
  screenshots?: { src: string; alt: string; label: string }[];
  description: string;
  roleLabel: string;
  role: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "D's Sweet Heritage",
    image: "/projects/ds-sweet-heritage.jpg",
    description:
      "A multi-page site for a Filipino kakanin business, with a full-width photo hero, woven-pattern heading, and product cards for Puto Bumbong, Kuchinta, and Biko Special.",
    roleLabel: "My role:",
    role: "Designed the UI/UX in Miro and Figma, then built it.",
    technologies: ["HTML", "CSS", "JavaScript", "Figma", "Miro"],
    highlights: [
      "Navigation for Home, Our Kakanin, About Us, and Check Out",
      "Banana-leaf green, gold, and woven textures",
      "Product cards with Details buttons",
    ],
  },
  {
    number: "02",
    title: "Dive",
    image: "/projects/dive.jpg",
    description:
      'An ocean-blue, glass-style landing page with rounded navigation, a search field, the headline "Together we keep the blue alive," and a Dive Deeper call to action.',
    roleLabel: "Focus:",
    role: "Layout, rounded components, and a cohesive blue palette.",
    technologies: [],
    highlights: [
      "Rounded, icon-labelled navigation",
      "Search field paired with a call to action",
      "Translucent panels on a single-color theme",
    ],
  },
  {
    number: "03",
    title: "Regal Time Pieces",
    image: "/projects/regal-time-pieces.jpg",
    description:
      'A vintage watch landing page with a dark hero photo, script lettering, an "Explore Collection" button, and round seal-style navigation.',
    roleLabel: "Focus:",
    role: "A strong visual theme with script and condensed type pairing.",
    technologies: [],
    highlights: [
      "Full-screen image hero",
      "Seal-style navigation buttons",
      "Clear call to action",
    ],
  },
  {
    number: "04",
    title: "Andam Davao",
    screenshots: [
      {
        src: "/projects/andam-davao-home.jpg",
        alt: "Andam Davao home screen with weather and emergency service shortcuts",
        label: "Home",
      },
      {
        src: "/projects/andam-davao-map.jpg",
        alt: "Evacuation map showing Davao centers and map markers",
        label: "Evacuation map",
      },
      {
        src: "/projects/andam-davao-more.jpg",
        alt: "More menu with hotlines, preparedness guides, emergency contacts, and settings",
        label: "More",
      },
    ],
    description:
      "A group project for IPT: an Android emergency preparedness app for Davao City, with evacuation centers, public alerts, emergency contacts, hazard updates, preparedness guides, and notifications.",
    roleLabel: "Built with:",
    role: "Kotlin, Jetpack Compose, and Firebase services.",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Firebase Authentication",
      "Cloud Firestore",
      "Firebase Realtime Database",
      "Firebase Cloud Messaging",
    ],
    highlights: [
      "Find evacuation centers and read live public announcements",
      "Manage emergency contacts and favorite evacuation centers",
      "Receive emergency, weather, and evacuation alerts",
    ],
    githubUrl: "https://github.com/daku48/Andam-Davao",
  },
];

export default function Home() {
  return (
    <>
      <TypewriterLoadingScreen />
      <header
        className="nav-wrap"
        style={{
          backdropFilter: "blur(18px) saturate(140%)",
          WebkitBackdropFilter: "blur(18px) saturate(140%)",
        }}
      >
        <SectionNavigation />
      </header>

      <main id="main">
        <section id="home" className="hero-section">
          <HeroBackgroundVideo />
          <div className="hero-copy">
            <p className="eyebrow">Hi there, I&apos;m</p>
            <h1>I Am a Web Developer</h1>
            <p className="hero-role">
              Dirke Angeles <span aria-hidden="true">·</span> BSIT Student
            </p>
            <p className="hero-description">
              I&apos;m a front-end developer and UI/UX designer in the making,
              building responsive websites and thoughtful digital experiences
              while studying Information Technology at Holy Cross of Davao
              College.
            </p>
            <div className="hero-actions">
              <a className="button button-primary hero-cta" href="#about">
                Get to Know Me
                <svg
                  className="hero-cta-arrow"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                className="button button-secondary"
                href="/resume/dirke-angeles-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Resume
              </a>
            </div>
          </div>

          <aside className="hero-portrait" aria-label="Portrait">
            <ProfilePhoto />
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
          <div className="section-heading">
            <p className="eyebrow">Skills</p>
            <h2>What I Work With</h2>
            <p className="section-intro">
              Taken from my resume, projects, and certificate. I&apos;m a
              student, so levels are stated plainly.
            </p>
          </div>
          <div className="skills-grid">
            <article className="skill-card">
              <h3>Front-End Development</h3>
              <ul className="skill-tags" aria-label="Front-end development skills">
                <li>HTML5</li>
                <li>CSS3</li>
                <li>JavaScript (basic to intermediate)</li>
                <li>Responsive web design</li>
                <li>Currently learning Next.js</li>
              </ul>
            </article>
            <article className="skill-card">
              <h3>UI/UX Design</h3>
              <ul className="skill-tags" aria-label="UI/UX design skills">
                <li>UI/UX design (entry level)</li>
                <li>Wireframing</li>
                <li>Prototyping</li>
                <li>Figma</li>
                <li>Miro</li>
              </ul>
            </article>
            <article className="skill-card">
              <h3>Android Development</h3>
              <ul className="skill-tags" aria-label="Android development skills">
                <li>Kotlin</li>
                <li>Jetpack Compose</li>
                <li>Firebase Authentication</li>
                <li>Cloud Firestore</li>
                <li>Firebase Realtime Database</li>
                <li>Firebase Cloud Messaging</li>
              </ul>
            </article>
            <article className="skill-card">
              <h3>Back-End Development</h3>
              <ul className="skill-tags" aria-label="Back-end development skills">
                <li>Entry level</li>
                <li>Currently learning</li>
              </ul>
            </article>
            <article className="skill-card">
              <h3>Tools</h3>
              <ul className="skill-tags" aria-label="Tools">
                <li>Visual Studio Code</li>
                <li>Android Studio</li>
                <li>Firebase</li>
                <li>Git &amp; GitHub (basic)</li>
                <li>Microsoft Word</li>
                <li>Excel</li>
                <li>PowerPoint</li>
              </ul>
            </article>
            <article className="skill-card">
              <h3>Computer Systems</h3>
              <ul className="skill-tags" aria-label="Computer systems skills">
                <li>Computer Systems Servicing NC II</li>
                <li>Install &amp; configure computer systems</li>
                <li>Set up computer networks &amp; servers</li>
                <li>Maintain &amp; repair systems</li>
              </ul>
            </article>
          </div>
        </section>
        <section id="projects" className="section">
          <div className="section-heading">
            <p className="eyebrow">Projects</p>
            <h2>Featured Projects</h2>
            <p className="section-intro">
              Four projects across web and Android, including an emergency
              preparedness app for Davao City.
            </p>
          </div>
          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                {project.screenshots ? (
                  <ProjectGallery
                    images={project.screenshots}
                    title={project.title}
                  />
                ) : project.image ? (
                  <ProjectScreenshot
                    src={project.image}
                    alt={`${project.title} website screenshot`}
                    title={project.title}
                  />
                ) : null}
                <div className="project-details">
                  <p className="project-label">Project {project.number}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <p className="project-role">
                    <strong>{project.roleLabel}</strong> {project.role}
                  </p>
                  {project.technologies.length > 0 && (
                    <ul
                      className="project-tags"
                      aria-label={`${project.title} technologies`}
                    >
                      {project.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  )}
                  {project.githubUrl && (
                    <a
                      className="button button-secondary project-repo-link"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on GitHub
                    </a>
                  )}
                  <ul className="project-highlights">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="resume" className="section resume-section">
          <div className="section-heading">
            <p className="eyebrow">Resume</p>
            <h2>Experience &amp; Education</h2>
            <p className="section-intro">
              Front-end development, UI/UX design, web projects, and my
              BSIT education in one document.
            </p>
          </div>
          <div className="resume-grid">
            <article className="resume-preview">
              <img
                src="/resume/dirke-angeles-resume-page.png"
                alt="Screenshot of Dirke Angeles resume"
              />
            </article>
            <article className="resume-details">
              <h3>Dirke Angeles</h3>
              <p className="resume-summary">
                Motivated and detail-oriented BSIT student with foundational
                knowledge in front-end development and UI/UX design.
              </p>
              <dl className="resume-facts">
                <div>
                  <dt>Experience</dt>
                  <dd>Front-End Developer &amp; UI/UX Designer</dd>
                </div>
                <div>
                  <dt>Education</dt>
                  <dd>Bachelor of Science in Information Technology</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>Davao City, Philippines</dd>
                </div>
              </dl>
              <div className="resume-actions">
                <a
                  className="button button-primary"
                  href="/resume/dirke-angeles-resume.pdf"
                  download="Dirke-Angeles-Resume.pdf"
                >
                  Download PDF
                </a>
                <a
                  className="button button-secondary"
                  href="/resume/dirke-angeles-resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Resume
                </a>
              </div>
            </article>
          </div>
        </section>
        <section id="contact" className="section">
          <div className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2>Get In Touch</h2>
            <p className="section-intro">
              I&apos;m happy to hear about learning opportunities,
              collaborations, and feedback on my work.
            </p>
          </div>
          <div className="contact-grid">
            <article className="contact-card">
              <span className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3.75 6.75h16.5v10.5H3.75z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path
                    d="m4.5 7.5 7.5 6 7.5-6"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <h3>Email</h3>
                <a href="mailto:dirkeangeles05@gmail.com">
                  dirkeangeles05@gmail.com
                </a>
              </div>
            </article>
            <article className="contact-card">
              <span className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M19 10.1c0 5-7 10.15-7 10.15S5 15.1 5 10.1a7 7 0 1 1 14 0Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="10"
                    r="2.25"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                </svg>
              </span>
              <div>
                <h3>Location</h3>
                <p>Davao City, Philippines</p>
              </div>
            </article>
          </div>
          <div className="contact-actions">
            <a
              className="button button-primary"
              href="mailto:dirkeangeles05@gmail.com"
            >
              Send me an email
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <a className="footer-brand" href="#home">
            Dirke Angeles
          </a>
          <p className="footer-copyright">
            &copy; 2026 Dirke Romaine D. Angeles.
          </p>
        </div>
      </footer>
    </>
  );
}
