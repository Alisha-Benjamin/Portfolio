import React from "react";
import { Link } from "react-scroll";
import "./App.css";

const projects = [
  {
    title: "Quiz Arcade",
    description:
      "An interactive accessibility-awareness app that gamifies WCAG 2.1 standards through fun quizzes and challenges. I designed and developed engaging quiz interfaces with clear layouts, accessible color schemes, and fully responsive design. Leveraging real-time Firebase integration, the app tracks user progress and powers a competitive leaderboard, encouraging users to learn accessibility best practices while competing in a fun, educational environment.",
    image: "/QuizArcade-Home.jpg",
    url: "https://a11y-game-v1.vercel.app/",
    orientation: "landscape",
  },
  {
    title: "Eco Eagle",
    description:
      "A mobile app for University of North Texas students that promotes sustainable habits through gamification. I designed and developed intuitive UI flows for completing daily, weekly, and one-time eco-friendly challenges, paired with a points-based reward system to motivate engagement. The app supports multiple tracking methods including QR codes, self-reports, and photo uploads, making participation simple and user-friendly. Using human-centered design principles, I crafted visuals, challenges, and community features that encourage consistent eco-conscious behavior.",
    image: "/Eco-Home.jpg",
    url: "https://youtu.be/r5SeB8jF3UQ",
    orientation: "portrait",
  },
];

function App() {
  return (
    <div>
      {/* Navigation */}
      <header className="header" role="banner">
        <nav className="nav-container" aria-label="Main navigation">
          <Link
            to="about"
            smooth={true}
            duration={500}
            offset={-50}
            className="logo"
          >
            Alisha B.
          </Link>
          <ul className="nav-list">
            <li>
              <Link
                to="about"
                smooth={true}
                duration={500}
                offset={-50}
                className="nav-link"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="experience"
                smooth={true}
                duration={500}
                offset={-50}
                className="nav-link"
              >
                Experience
              </Link>
            </li>
            <li>
              <Link
                to="projects"
                smooth={true}
                duration={500}
                offset={-50}
                className="nav-link"
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                to="contact"
                smooth={true}
                duration={500}
                offset={-50}
                className="nav-link"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </header>


      {/* Sections */}
      <main>
        {/* About Section */}
        <section id="about" className="section about-section" tabIndex="-1">
          <img src="/Alisha.png" alt="Alisha Benjamin smiling" className="about-image" />
          <div className="about-text">
            <h1>Hi! I’m Alisha.</h1>
            <p>
               I am a passionate UI Designer and Software Developer dedicated to creating intuitive, accessible, and visually engaging digital experiences. I specialize in designing interfaces that are both aesthetically pleasing and user-friendly, while also building functional, efficient software that brings designs to life. My work bridges the gap between design and development, ensuring that every project I create not only looks great but also delivers seamless usability and performance.
            </p>
            <button className="resume" onClick={() => window.open("/AlishaBenjaminResume.pdf", "_blank")}>Resume</button>
          </div>
        </section>

        {/* Experience Section */}
        
            <section id="experience" className="section experience-section" tabIndex="-1">
              <h1 className="section-title">Experience</h1>
                <div className="experience-item">
                  <h2 className="job-title">Barista & Inventory Checker</h2>
                    <div className="job-details">
                      <span>Tom Thumb</span>
                      <span>Mesquite, Texas</span>
                      <span>June 2022 - July 2023</span>
                    </div>
                  <ul>
                    <li>Managed inventory and sales as a barista and inventory checker.</li>
                    <li>Ensured product availability and streamlined customer service.</li>
                    <li>Collaborated with a diverse team in a fast-paced retail environment.</li>
                    <li>Handled cash and card transactions with attention to detail.</li>
                  </ul>
                </div>
              <div className="experience-item">
                <h2 className="job-title">Software Engineering Intern</h2>
                <div className="job-details">
                  <span>Franco Remodeling & Construction</span>
                  <span>Dallas, Texas</span>
                  <span>May 2024 - August 2024</span>
                </div>
                <ul>
                  <li>Designed and built internal dashboards with React + Firebase to improve visibility of project timelines, worker schedules, and material tracking.</li>
                  <li>Translated user needs into intuitive UI layouts that simplified workflows for non-technical staff.</li>
                  <li>Conducted iterative feedback sessions with engineers and office staff to refine usability.</li>
                  <li>Collaborated in Agile sprints, contributing to both front-end development and user experience improvements.</li>
                </ul>
              </div>
            </section>


        {/* Projects Section */}
        <section id="projects" className="section projects-section" tabIndex="-1">
          <h1 className="section-title">Projects</h1>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <a
                key={index}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card"
              >
                <div className={`project-image-container ${project.orientation}`}>
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="project-image"
                  />
                </div>
                <div className="project-info">
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                  {project.url && (
                    <button
                      className="video-button"
                      onClick={(e) => {
                        e.preventDefault(); // prevent card link from triggering
                        window.open(project.url, "_blank", "noopener,noreferrer");
                      }}
                    >
                      ▶ Demo
                    </button>
                  )}
                </div>
              </a>
            ))}
          </div>
        </section>

         {/* Contact Section */}
        <section id="contact" className="contact-section">
          <div className="contact-container">
            <h1 className="section-title">Get in Touch</h1>
            <p className="contact-intro">
              I'd love to connect and discuss how I can help bring your next project to life.
            </p>
            <div className="contact-info-grid">
              <div className="contact-item">
                <h3>Email</h3>
                <p>
                  <a
                    href="mailto:alishabenjamin9@gmail.com"
                    className="contact-link"
                    aria-label="Email me at alishabenjamin9@gmail.com"
                  >
                    alishabenjamin9@gmail.com
                  </a>
                </p>
              </div>
              <div className="contact-item">
                <h3>Phone</h3>
                <p>
                  <a
                    href="tel:+12144995143"
                    className="contact-link"
                    aria-label="Call me at 214-499-5143"
                  >
                    (214) 499-5143
                  </a>
                </p>
              </div>
              <div className="contact-item">
                <h3>LinkedIn</h3>
                <p>
                  <a
                    href="https://linkedin.com/in/alisha-benjamin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                    aria-label="LinkedIn Profile"
                  >
                    alisha-benjamin
                  </a>
                </p>
              </div>
              <div className="contact-item">
                <h3>GitHub</h3>
                <p>
                  <a
                    href="https://github.com/alisha-benjamin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                    aria-label="GitHub Profile"
                  >
                    alisha-benjamin
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>© {new Date().getFullYear()} Alisha Benjamin</p>
          <div className="social-links">
            <a
              href="https://linkedin.com/in/alisha-benjamin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
            >
              <i className="fab fa-linkedin" aria-hidden="true"></i>
            </a>
            <a
              href="https://github.com/alisha-benjamin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
            >
              <i className="fab fa-github" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
