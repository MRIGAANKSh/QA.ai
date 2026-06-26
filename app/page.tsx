"use client";

import {
  UserButton,
  SignInButton,
  useUser,
} from "@clerk/nextjs";
import React from "react";

export default function Home() {
  const { isSignedIn } = useUser();

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .qa-title { font-size: 3.8rem !important; }
          .qa-subtitle { font-size: 1.05rem !important; }
          .qa-hero { min-height: 80vh !important; padding: 1rem !important; }
          .qa-badge { font-size: 0.82rem !important; }
          .qa-primary-btn, .qa-secondary-btn { padding: 0.85rem 2rem !important; font-size: 0.95rem !important; }
        }
        @media (max-width: 480px) {
          .qa-title { font-size: 2.6rem !important; letter-spacing: -0.05em !important; }
          .qa-subtitle { font-size: 0.95rem !important; }
          .qa-hero { padding: 0.5rem !important; }
          .qa-button-group { flex-direction: column !important; align-items: center !important; }
          .qa-primary-btn, .qa-secondary-btn { width: 100% !important; text-align: center !important; }
          .qa-logo { font-size: 1.4rem !important; }
          .qa-signin-btn { padding: 0.6rem 1.2rem !important; font-size: 0.85rem !important; }
        }
      `}</style>

      <main style={styles.container}>
        {/* Gradient Blurs */}
        <div style={styles.blurTop}></div>
        <div style={styles.blurBottom}></div>

        {/* Navbar */}
        <nav style={styles.navbar}>
          <div className="qa-logo" style={styles.logo}>
            QA<span style={styles.logoGreen}>.AI</span>
          </div>

          {isSignedIn ? (
            <UserButton
              appearance={{
                elements: {
                  avatarBox: {
                    width: "42px",
                    height: "42px",
                    border: "2px solid #22c55e",
                    boxShadow: "0 8px 20px rgba(34,197,94,.25)",
                  },
                },
              }}
            />
          ) : (
            <SignInButton mode="modal">
              <button className="qa-signin-btn" style={styles.signInButton}>
                Sign In
              </button>
            </SignInButton>
          )}
        </nav>

        {/* Hero */}
        <section className="qa-hero" style={styles.hero}>
          <div className="qa-badge" style={styles.badge}>AI Powered Testing Platform</div>

          <h1 className="qa-title" style={styles.title}>
            Intelligent Testing.
            <br />
            <span style={styles.gradientText}>Better Software.</span>
          </h1>

          <p className="qa-subtitle" style={styles.subtitle}>
            QA.AI helps teams automate testing, detect issues early,
            and ship high-quality software with confidence.
          </p>

          <div className="qa-button-group" style={styles.buttonGroup}>
            {isSignedIn ? (
              <a href="/workspace" className="qa-primary-btn" style={styles.primaryButton}>
                Get Started Free
              </a>
            ) : (
              <SignInButton mode="modal">
                <button className="qa-primary-btn" style={styles.primaryButton}>
                  Get Started Free
                </button>
              </SignInButton>
            )}

            <a href="/Support" className="qa-secondary-btn" style={styles.secondaryButton}>
              Support
            </a>
          </div>
        </section>

        {/* Bottom Waves */}
        <div style={styles.wave}></div>
      </main>
    </>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    position: "relative",
    overflow: "hidden",
    background:
      "linear-gradient(to bottom right, #ffffff 0%, #f0fdf4 45%, #dcfce7 100%)",
    fontFamily:
      "'Inter', 'SF Pro Display', system-ui, sans-serif",
    padding: "2rem",
    boxSizing: "border-box",
  },

  navbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    zIndex: 10,
  },

  logo: {
    fontSize: "1.8rem",
    fontWeight: 700,
    letterSpacing: "-0.04em",
    color: "#111827",
  },

  logoGreen: {
    color: "#22c55e",
  },

  hero: {
    minHeight: "85vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    maxWidth: "980px",
    margin: "0 auto",
    position: "relative",
    zIndex: 5,
    padding: "2rem 1rem",
    boxSizing: "border-box",
  },

  badge: {
    padding: "0.65rem 1.2rem",
    borderRadius: "999px",
    background: "rgba(34,197,94,0.08)",
    border: "1px solid rgba(34,197,94,0.15)",
    color: "#16a34a",
    fontSize: "0.9rem",
    fontWeight: 500,
    letterSpacing: "-0.01em",
    marginBottom: "2rem",
    backdropFilter: "blur(12px)",
  },

  title: {
    fontSize: "5.8rem",
    lineHeight: 1,
    letterSpacing: "-0.08em",
    fontWeight: 300,
    color: "#0f172a",
    margin: 0,
  },

  gradientText: {
    background: "linear-gradient(to right, #16a34a, #4ade80)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  subtitle: {
    marginTop: "2rem",
    fontSize: "1.2rem",
    maxWidth: "760px",
    lineHeight: 1.9,
    color: "#64748b",
    fontWeight: 300,
    letterSpacing: "-0.02em",
  },

  buttonGroup: {
    display: "flex",
    gap: "1rem",
    marginTop: "3rem",
    flexWrap: "wrap",
    justifyContent: "center",
  },

  primaryButton: {
    padding: "1rem 2.8rem",
    borderRadius: "999px",
    background:
      "linear-gradient(135deg,#16a34a 0%,#22c55e 50%,#4ade80 100%)",
    color: "#fff",
    textDecoration: "none",
    fontWeight: 700,
    fontSize: "1rem",
    letterSpacing: "-0.02em",
    border: "none",
    cursor: "pointer",
    boxShadow:
      "0 12px 32px rgba(34,197,94,.28),0 4px 12px rgba(34,197,94,.15)",
    transition: "all .3s ease",
  },

  secondaryButton: {
    padding: "1rem 2.8rem",
    borderRadius: "999px",
    background: "rgba(255,255,255,.85)",
    color: "#166534",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "1rem",
    border: "1px solid rgba(34,197,94,.15)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 8px 24px rgba(15,23,42,.06)",
    transition: "all .3s ease",
  },

  signInButton: {
    padding: "0.75rem 1.75rem",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.45)",
    color: "#166534",
    border: "1.5px solid rgba(34,197,94,0.25)",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "0.95rem",
    letterSpacing: "-0.02em",
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    transition: "all .25s ease",
    boxShadow:
      "0 8px 24px rgba(15,23,42,.04), inset 0 1px 0 rgba(255,255,255,.7)",
  },

  blurTop: {
    position: "absolute",
    top: "-150px",
    left: "-120px",
    width: "420px",
    height: "420px",
    background: "#4ade80",
    opacity: 0.18,
    filter: "blur(120px)",
    borderRadius: "999px",
  },

  blurBottom: {
    position: "absolute",
    bottom: "-180px",
    right: "-140px",
    width: "500px",
    height: "500px",
    background: "#22c55e",
    opacity: 0.18,
    filter: "blur(140px)",
    borderRadius: "999px",
  },

  wave: {
    position: "absolute",
    bottom: "-120px",
    left: "-5%",
    width: "110%",
    height: "280px",
    background:
      "radial-gradient(circle at top, rgba(34,197,94,.25), transparent 70%)",
    filter: "blur(20px)",
    borderRadius: "50%",
  },
};