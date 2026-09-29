import Link from "next/link";

export default function AdminPage() {
  return (
    <main className="admin-login-page">
      <div className="admin-login-card">

        <Link href="/" className="admin-logo-link">
          <img
            src="/logo.jpg"
            alt="Ready2Care"
            className="admin-logo"
          />
        </Link>

        <p className="eyebrow">READY2CARE ADMIN</p>

        <h1>Admin Portal</h1>

        <p className="admin-intro">
          Sign in to manage Ready2Care learning resources,
          practice materials, downloads, and student content.
        </p>

        <div className="admin-login-box">
          <h2>Administrator Sign In</h2>

          <p>
            Secure administrator access is being connected to
            Ready2Care.
          </p>

          <Link href="/admin/dashboard" className="primary-button">
            Continue to Admin Dashboard
          </Link>
        </div>

        <Link href="/" className="admin-back-link">
          ← Return to Ready2Care
        </Link>

      </div>
    </main>
  );
}
