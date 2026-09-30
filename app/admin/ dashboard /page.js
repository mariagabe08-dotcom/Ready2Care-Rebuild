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
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/admin");
  }

  const role = user.app_metadata?.role;

  if (role !== "admin") {
    redirect("/");
  }

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <Link href="/" style={styles.logoLink}>
            <img
              src="/logo.jpg"
              alt="Ready2Care"
              style={styles.logo}
            />
          </Link>

          <div style={styles.headerActions}>
            <span style={styles.adminBadge}>ADMIN</span>

            <Link href="/" style={styles.websiteButton}>
              View Website
            </Link>
          </div>
        </div>
      </header>

      <section style={styles.content}>
        <div style={styles.welcome}>
          <p style={styles.eyebrow}>READY2CARE ADMINISTRATION</p>

          <h1 style={styles.heading}>Admin Dashboard</h1>

          <p style={styles.intro}>
            Welcome back. Manage your Ready2Care study resources and website
            content from one place.
          </p>

          <div style={styles.signedIn}>
            Signed in as <strong>{user.email}</strong>
          </div>
        </div>

        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <strong style={styles.statNumber}>6</strong>
            <span style={styles.statLabel}>Resource Areas</span>
          </div>

          <div style={styles.statCard}>
            <strong style={styles.statNumber}>CNA</strong>
            <span style={styles.statLabel}>Study Center</span>
          </div>

          <div style={styles.statCard}>
            <strong style={styles.statNumber}>HCA</strong>
            <span style={styles.statLabel}>Study Center</span>
          </div>

          <div style={styles.statCard}>
            <strong style={styles.statNumber}>ADMIN</strong>
            <span style={styles.statLabel}>Authorized Access</span>
          </div>
        </div>

        <div style={styles.sectionHeader}>
          <p style={styles.eyebrow}>CONTENT MANAGEMENT</p>
          <h2 style={styles.sectionTitle}>Manage Ready2Care</h2>

          <p style={styles.sectionText}>
            Select the area you want to update.
          </p>
        </div>

        <div style={styles.grid}>
          {adminSections.map((section) => (
            <Link
              href={section.href}
              key={section.title}
              style={styles.card}
            >
              <div style={styles.cardTop}>
                <span style={styles.cardDot}></span>
                <span style={styles.cardLabel}>MANAGE</span>
              </div>

              <h3 style={styles.cardTitle}>{section.title}</h3>

              <p style={styles.cardDescription}>
                {section.description}
              </p>

              <span style={styles.cardLink}>
                Manage Content →
              </span>
            </Link>
          ))}
        </div>

        <div style={styles.note}>
          <div>
            <strong style={styles.noteTitle}>
              Administrator Area
            </strong>

            <p style={styles.noteText}>
              This dashboard is restricted to authorized Ready2Care
              administrators.
            </p>
          </div>

          <span style={styles.secureBadge}>Secure Access</span>
        </div>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f8fb",
    fontFamily: "Arial, Helvetica, sans-serif",
    color: "#08345e",
  },

  header: {
    background: "#ffffff",
    borderBottom: "4px solid #dcae42",
    boxShadow: "0 3px 14px rgba(8, 52, 94, 0.07)",
  },

  headerInner: {
    maxWidth: "1240px",
    margin: "0 auto",
    padding: "18px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "24px",
    flexWrap: "wrap",
  },

  logoLink: {
    display: "block",
    textDecoration: "none",
  },

  logo: {
    display: "block",
    width: "280px",
    maxWidth: "100%",
    height: "auto",
  },

  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  adminBadge: {
    background: "#f5e5b7",
    color: "#805800",
    borderRadius: "999px",
    padding: "9px 14px",
    fontSize: "12px",
    fontWeight: "800",
    letterSpacing: "1px",
  },

  websiteButton: {
    background: "#08345e",
    color: "#ffffff",
    textDecoration: "none",
    borderRadius: "9px",
    padding: "11px 18px",
    fontWeight: "700",
    fontSize: "14px",
  },

  content: {
    maxWidth: "1240px",
    margin: "0 auto",
    padding: "55px 24px 70px",
  },

  welcome: {
    maxWidth: "760px",
    marginBottom: "35px",
  },

  eyebrow: {
    color: "#ad7600",
    fontSize: "13px",
    fontWeight: "800",
    letterSpacing: "2px",
    margin: "0 0 10px",
  },

  heading: {
    color: "#08345e",
    fontSize: "46px",
    lineHeight: "1.1",
    margin: "0 0 16px",
  },

  intro: {
    color: "#536b80",
    fontSize: "18px",
    lineHeight: "1.65",
    margin: "0 0 20px",
  },

  signedIn: {
    display: "inline-block",
    background: "#ffffff",
    border: "1px solid #dce5ed",
    borderRadius: "9px",
    padding: "11px 15px",
    color: "#52697d",
    fontSize: "14px",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
    marginBottom: "55px",
  },

  statCard: {
    background: "#ffffff",
    border: "1px solid #dfe7ee",
    borderRadius: "14px",
    padding: "22px",
    boxShadow: "0 8px 25px rgba(8, 52, 94, 0.05)",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  statNumber: {
    color: "#08345e",
    fontSize: "24px",
  },

  statLabel: {
    color: "#60778b",
    fontSize: "14px",
  },

  sectionHeader: {
    marginBottom: "24px",
  },

  sectionTitle: {
    color: "#08345e",
    fontSize: "32px",
    margin: "0 0 8px",
  },

  sectionText: {
    color: "#60778b",
    fontSize: "16px",
    margin: 0,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "#ffffff",
    border: "1px solid #dce5ed",
    borderRadius: "16px",
    padding: "26px",
    textDecoration: "none",
    color: "#08345e",
    boxShadow: "0 10px 30px rgba(8, 52, 94, 0.06)",
  },

  cardTop: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "20px",
  },

  cardDot: {
    width: "9px",
    height: "9px",
    borderRadius: "50%",
    background: "#dcae42",
  },

  cardLabel: {
    color: "#9b6b00",
    fontSize: "11px",
    fontWeight: "800",
    letterSpacing: "1.5px",
  },

  cardTitle: {
    color: "#08345e",
    fontSize: "21px",
    margin: "0 0 12px",
  },

  cardDescription: {
    color: "#60778b",
    fontSize: "15px",
    lineHeight: "1.6",
    margin: "0 0 24px",
  },

  cardLink: {
    color: "#08345e",
    fontSize: "14px",
    fontWeight: "800",
  },

  note: {
    marginTop: "40px",
    background: "#08345e",
    borderRadius: "16px",
    padding: "25px",
    color: "#ffffff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
  },

  noteTitle: {
    fontSize: "17px",
  },

  noteText: {
    margin: "6px 0 0",
    color: "#dce8f2",
    fontSize: "14px",
  },

  secureBadge: {
    background: "#ffffff",
    color: "#08345e",
    borderRadius: "999px",
    padding: "9px 14px",
    fontSize: "12px",
    fontWeight: "800",
  },
};
