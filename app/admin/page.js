"use client";

import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );

  async function handleLogin(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        console.error("Supabase login error:", error);

        setMessage(`Login failed: ${error.message}`);
        setLoading(false);
        return;
      }

      if (!data?.user) {
        setMessage("Login failed. No user account was returned.");
        setLoading(false);
        return;
      }

      const role = data.user.app_metadata?.role;

      if (role !== "admin") {
        await supabase.auth.signOut();

        setMessage(
          "This account is not authorized to access the Ready2Care admin area."
        );

        setLoading(false);
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch (error) {
      console.error("Admin login error:", error);

      setMessage(
        `Something went wrong: ${
          error?.message || "Please try signing in again."
        }`
      );

      setLoading(false);
    }
  }

  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <Link href="/" style={styles.logoLink}>
          <img
            src="/logo.jpg"
            alt="Ready2Care"
            style={styles.logo}
          />
        </Link>

        <div style={styles.divider}></div>

        <p style={styles.eyebrow}>READY2CARE ADMIN</p>

        <h1 style={styles.heading}>Admin Login</h1>

        <p style={styles.intro}>
          Sign in to manage Ready2Care study resources and website content.
        </p>

        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.field}>
            <label htmlFor="email" style={styles.label}>
              Email address
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your admin email"
              autoComplete="email"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label htmlFor="password" style={styles.label}>
              Password
            </label>

            <div style={styles.passwordWrapper}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                style={styles.passwordInput}
              />

              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                style={styles.showButton}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {message && (
            <div style={styles.message} role="alert">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.loginButton,
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Signing in..." : "Sign In to Admin"}
          </button>
        </form>

        <div style={styles.securityNote}>
          <strong>Administrator access only</strong>
          <span>
            This area is restricted to authorized Ready2Care administrators.
          </span>
        </div>

        <Link href="/" style={styles.backLink}>
          ← Back to Ready2Care
        </Link>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #f5f8fb 0%, #ffffff 55%, #f8f1df 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
    fontFamily: "Arial, Helvetica, sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "520px",
    background: "#ffffff",
    borderRadius: "24px",
    padding: "42px",
    boxShadow: "0 24px 70px rgba(8, 52, 94, 0.12)",
    border: "1px solid #e2eaf1",
  },

  logoLink: {
    display: "block",
    textAlign: "center",
    textDecoration: "none",
  },

  logo: {
    display: "block",
    width: "100%",
    maxWidth: "360px",
    height: "auto",
    margin: "0 auto",
    objectFit: "contain",
  },

  divider: {
    height: "1px",
    background: "#e7edf3",
    margin: "26px 0 30px",
  },

  eyebrow: {
    color: "#b17a08",
    fontSize: "13px",
    fontWeight: "800",
    letterSpacing: "2px",
    margin: "0 0 10px",
  },

  heading: {
    color: "#08345e",
    fontSize: "38px",
    lineHeight: "1.1",
    margin: "0 0 14px",
  },

  intro: {
    color: "#52697d",
    fontSize: "16px",
    lineHeight: "1.65",
    margin: "0 0 30px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  label: {
    color: "#0a3158",
    fontSize: "14px",
    fontWeight: "700",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    border: "1px solid #cbd7e2",
    borderRadius: "10px",
    padding: "14px 15px",
    fontSize: "16px",
    color: "#142b3e",
    background: "#ffffff",
    outline: "none",
  },

  passwordWrapper: {
    display: "flex",
    alignItems: "stretch",
    border: "1px solid #cbd7e2",
    borderRadius: "10px",
    overflow: "hidden",
    background: "#ffffff",
  },

  passwordInput: {
    flex: "1",
    minWidth: "0",
    border: "none",
    padding: "14px 15px",
    fontSize: "16px",
    color: "#142b3e",
    background: "#ffffff",
    outline: "none",
  },

  showButton: {
    border: "none",
    borderLeft: "1px solid #e1e7ed",
    background: "#f7f9fb",
    color: "#08345e",
    padding: "0 16px",
    fontWeight: "700",
    cursor: "pointer",
  },

  message: {
    padding: "13px 15px",
    borderRadius: "9px",
    background: "#fff4f2",
    border: "1px solid #f1c7c1",
    color: "#9b2c20",
    fontSize: "14px",
    lineHeight: "1.5",
  },

  loginButton: {
    width: "100%",
    border: "none",
    borderRadius: "10px",
    padding: "15px 20px",
    background: "#08345e",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: "800",
    boxShadow: "0 8px 20px rgba(8, 52, 94, 0.16)",
  },

  securityNote: {
    marginTop: "28px",
    padding: "15px",
    borderRadius: "10px",
    background: "#f7fafc",
    color: "#52697d",
    fontSize: "13px",
    lineHeight: "1.5",
    display: "flex",
    flexDirection: "column",
    gap: "3px",
  },

  backLink: {
    display: "block",
    marginTop: "24px",
    color: "#08345e",
    textDecoration: "none",
    fontWeight: "700",
    textAlign: "center",
    fontSize: "14px",
  },
};
