"use client"
import { UserButton } from "@clerk/nextjs";
import React from "react";

export default function Home() {
  return (
    <main style={styles.container}>
      {/* Gradient Blurs */}
      <div style={styles.blurTop}></div>
      <div style={styles.blurBottom}></div>

      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.logo}>
          QA<span style={styles.logoGreen}>.AI</span>
        </div>

        <UserButton />
      </nav>

      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.badge}>AI Powered Testing Platform</div>

        <h1 style={styles.title}>
          Intelligent Testing.
          <br />
          <span style={styles.gradientText}>Better Software.</span>
        </h1>

        <p style={styles.subtitle}>
          QA.AI helps teams automate testing, detect issues early,
          and ship high-quality software with confidence.
        </p>

        <div style={styles.buttonGroup}>
          <div style={styles.buttonGroup}>
  <a href="#" style={styles.primaryButton}>
    Get Started Free
  </a>

  <a href="#" style={styles.secondaryButton}>
    Watch Demo
  </a>
</div>
        </div>
      </section>

      {/* Bottom Waves */}
      <div style={styles.wave}></div>
    </main>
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
    "linear-gradient(135deg, #16a34a 0%, #22c55e 50%, #4ade80 100%)",
  color: "#fff",
  textDecoration: "none",
  fontWeight: 700,
  fontSize: "1rem",
  letterSpacing: "-0.02em",
  border: "none",
  boxShadow:
    "0 12px 32px rgba(34,197,94,0.28), 0 4px 12px rgba(34,197,94,0.15)",
  transition: "all .3s ease",
},

secondaryButton: {
  padding: "1rem 2.8rem",
  borderRadius: "999px",
  background: "rgba(255,255,255,0.85)",
  color: "#166534",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: "1rem",
  border: "1px solid rgba(34,197,94,0.15)",
  backdropFilter: "blur(12px)",
  boxShadow: "0 8px 24px rgba(15,23,42,0.06)",
  transition: "all .3s ease",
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
      "radial-gradient(circle at top, rgba(34,197,94,0.25), transparent 70%)",
    filter: "blur(20px)",
    borderRadius: "50%",
  },
};