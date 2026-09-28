import Link from "next/link";

const resources = [
  {
    label: "CNA",
    title: "CNA Study Center",
    description:
      "Review CNA fundamentals, core concepts, skills, study resources, and certification preparation.",
    href: "/cna",
    action: "Open CNA Center",
  },
  {
    label: "HCA",
    title: "HCA Study Center",
    description:
      "Study Home Care Aide concepts, caregiving topics, safety, communication, and client-centered care.",
    href: "/hca",
    action: "Open HCA Center",
  },
  {
    label: "PRACTICE",
    title: "Practice Center",
    description:
      "Strengthen your knowledge with practice questions, review activities, and focused study tools.",
    href: "/practice",
    action: "Start Practicing",
  },
  {
    label: "SKILLS",
    title: "Skills Review",
    description:
      "Review caregiving skills, procedures, safety concepts, and important reminders before skills practice.",
    href: "/skills",
    action: "Review Skills",
  },
  {
    label: "DOWNLOADS",
    title: "Study Downloads",
    description:
      "Access study guides, worksheets, checklists, and other learning resources in one organized area.",
    href: "/downloads",
    action: "View Downloads",
  },
  {
    label: "CAREER",
    title: "Career Center",
    description:
      "Explore career preparation, job-search support, resume resources, and tools for your next step in care.",
    href: "/career",
    action: "Open Career Center",
  },
];

export default function HomePage() {
  return (
    <main className="site-shell">

      {/* ========================================
          HEADER
      ======================================== */}
      <header className="site-header">
        <div className="header-inner">

          {/* LOGO */}
          <Link href="/" className="brand">
            <img
              src="/ready2care-logo.jpg"
              alt="Ready2Care"
              className="brand-logo"
            />
          </Link>

          {/* NAVIGATION */}
          <nav className="main-nav" aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/cna">CNA</Link>
            <Link href="/hca">HCA</Link>
            <Link href="/practice">Practice</Link>
            <Link href="/skills">Skills</Link>
            <Link href="/career">Career</Link>
          </nav>

          {/* LOGIN BUTTONS */}
          <div className="header-actions">
            <Link href="/login" className="header-login">
              Student Login
            </Link>

            <Link href="/admin" className="header-admin">
              Admin Login
            </Link>
          </div>
        </div>
      </header>

      {/* ========================================
          HERO
      ======================================== */}
      <section className="home-hero">
        <div className="page-container hero-grid">

          <div className="hero-content">
            <p className="eyebrow">
              READY2CARE STUDENT RESOURCE CENTER
            </p>

            <h1>
              Study smarter.
              <br />
              Build skills.
              <br />
              Step into care with confidence.
            </h1>

            <p className="hero-text">
              A practical online resource center for CNA and HCA students.
              Review important concepts, strengthen your skills, practice what
              you know, and prepare for your next step in caregiving.
            </p>

            <div className="hero-actions">
              <a href="#resources" className="primary-button">
                Explore Resources
              </a>

              <Link href="/practice" className="secondary-button">
                Practice Questions
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE HERO CARD */}
          <div className="hero-card">
            <p className="hero-card-label">
              STUDY CENTER
            </p>

            <h2>
              Everything organized in one place.
            </h2>

            <div className="hero-feature-list">

              <div className="hero-feature">
                <span>01</span>

                <div>
                  <strong>Learn</strong>

                  <p>
                    Review CNA and HCA study topics.
                  </p>
                </div>
              </div>

              <div className="hero-feature">
                <span>02</span>

                <div>
                  <strong>Practice</strong>

                  <p>
                    Check your knowledge with practice activities.
                  </p>
                </div>
              </div>

              <div className="hero-feature">
                <span>03</span>

                <div>
                  <strong>Build Skills</strong>

                  <p>
                    Review important caregiving skills and procedures.
                  </p>
                </div>
              </div>

              <div className="hero-feature">
                <span>04</span>

                <div>
                  <strong>Prepare</strong>

                  <p>
                    Use career resources when you're ready for the next step.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          RESOURCE CENTER
      ======================================== */}
      <section
        className="resource-section"
        id="resources"
      >
        <div className="page-container">

          <div className="section-heading">

            <div>
              <p className="eyebrow">
                LEARNING RESOURCES
              </p>

              <h2>
                Ready2Care Resource Center
              </h2>
            </div>

            <p>
              Choose the area you need today. Everything is organized so you
              can spend less time searching and more time studying.
            </p>

          </div>

          <div className="resource-grid">

            {resources.map((resource) => (
              <Link
                href={resource.href}
                className="resource-card"
                key={resource.title}
              >
                <span className="resource-label">
                  {resource.label}
                </span>

                <h3>
                  {resource.title}
                </h3>

                <p>
                  {resource.description}
                </p>

                <span className="resource-link">
                  {resource.action} →
                </span>
              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* ========================================
          QUICK START
      ======================================== */}
      <section className="quick-start-section">
        <div className="page-container">

          <div className="quick-start-card">

            <div>
              <p className="eyebrow">
                NOT SURE WHERE TO BEGIN?
              </p>

              <h2>
                Start with the study area that matches your goal.
              </h2>

              <p>
                CNA and HCA students can move directly into their study
                center, while returning students can jump into practice
                questions or skills review.
              </p>
            </div>

            <div className="quick-start-actions">

              <Link
                href="/cna"
                className="primary-button"
              >
                CNA Resources
              </Link>

              <Link
                href="/hca"
                className="secondary-button light"
              >
                HCA Resources
              </Link>

            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          STUDY NOTE
      ======================================== */}
      <section className="study-note-section">
        <div className="page-container">

          <div className="study-note">
            <strong>
              Ready2Care study note:
            </strong>{" "}

            Ready2Care provides supplemental educational and study resources.
            These materials do not replace an approved training program,
            instructor guidance, supervised skills or clinical training,
            competency evaluation, employer requirements, or applicable
            certification requirements.
          </div>

        </div>
      </section>

      {/* ========================================
          FOOTER
      ======================================== */}
      <footer className="site-footer">
        <div className="page-container footer-inner">

          <div>
            <strong>
              Ready2Care
            </strong>

            <p>
              Study smarter. Build skills. Step into care with confidence.
            </p>
          </div>

          <div className="footer-links">
            <Link href="/cna">
              CNA
            </Link>

            <Link href="/hca">
              HCA
            </Link>

            <Link href="/practice">
              Practice
            </Link>

            <Link href="/skills">
              Skills
            </Link>

            <Link href="/career">
              Career
            </Link>

            <Link href="/admin">
              Admin
            </Link>
          </div>

        </div>
      </footer>

    </main>
  );
}
