import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";

const adminSections = [
  {
    title: "CNA Study Center",
    description:
      "Add and manage CNA lessons, study topics, review materials, and resources.",
    href: "/admin/cna",
  },
  {
    title: "HCA Study Center",
    description:
      "Add and manage Home Care Aide lessons, caregiving topics, and resources.",
    href: "/admin/hca",
  },
  {
    title: "Practice Questions",
    description:
      "Create and manage practice questions, answers, and explanations.",
    href: "/admin/practice",
  },
  {
    title: "Skills Review",
    description:
      "Manage caregiving skills, procedures, safety reminders, and review content.",
    href: "/admin/skills",
  },
  {
    title: "Study Downloads",
    description:
      "Manage worksheets, study guides, checklists, and downloadable resources.",
    href: "/admin/downloads",
  },
  {
    title: "Career Center",
    description:
      "Manage career preparation, resume resources, and job-readiness content.",
    href: "/admin/career",
  },
];

export default async function AdminDashboardPage() {
  const supabase = createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  // Not signed in
  if (error || !user) {
    redirect("/admin");
  }

  // Signed in, but not an administrator
  const role = user.app_metadata?.role;

  if (role !== "admin") {
    redirect("/");
  }

  return (
    <main className="admin-dashboard">
      <header className="admin-dashboard-header">
        <div className="admin-dashboard-brand">
          <img
            src="/logo.jpg"
            alt="Ready2Care"
            className="admin-dashboard-logo"
          />

          <div>
            <p className="admin-eyebrow">READY2CARE</p>
            <h1>Admin Dashboard</h1>
          </div>
        </div>

        <Link href="/" className="admin-view-site">
          View Website
        </Link>
      </header>

      <section className="admin-dashboard-content">
        <div className="admin-welcome">
          <p className="admin-eyebrow">CONTENT MANAGEMENT</p>

          <h2>Welcome to your Ready2Care dashboard.</h2>

          <p>
            Signed in as <strong>{user.email}</strong>
          </p>

          <p>
            Choose a section below to manage your Ready2Care educational
            resources.
          </p>
        </div>

        <div className="admin-stats">
          <div className="admin-stat-card">
            <span>6</span>
            <p>Resource Areas</p>
          </div>

          <div className="admin-stat-card">
            <span>CNA</span>
            <p>Study Center</p>
          </div>

          <div className="admin-stat-card">
            <span>HCA</span>
            <p>Study Center</p>
          </div>

          <div className="admin-stat-card">
            <span>ADMIN</span>
            <p>Authorized Access</p>
          </div>
        </div>

        <div className="admin-section-heading">
          <div>
            <p className="admin-eyebrow">MANAGE READY2CARE</p>
            <h2>Website Content</h2>
          </div>
        </div>

        <div className="admin-resource-grid">
          {adminSections.map((section) => (
            <Link
              href={section.href}
              className="admin-resource-card"
              key={section.title}
            >
              <h3>{section.title}</h3>

              <p>{section.description}</p>

              <span>Manage Content →</span>
            </Link>
          ))}
        </div>

        <div className="admin-dashboard-note">
          <strong>Administrator Area</strong>

          <p>
            This dashboard is restricted to authorized Ready2Care
            administrators.
          </p>
        </div>
      </section>
    </main>
  );
}
