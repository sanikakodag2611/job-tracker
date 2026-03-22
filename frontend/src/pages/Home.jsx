import React from "react";
import { Link } from "react-router-dom";

import heroImg from "../assets/hero.png";
import trackImg from "../assets/track.png";
import interviewImg from "../assets/interview.png";
import analyticsImg from "../assets/analytics.png";

export default function Home() {
  return (
    <div style={styles.container}>

      {/* NAVBAR */}
      <nav style={styles.navbar}>
        <h2>JobTracker</h2>
        <div>
          <Link to="/login" style={styles.navBtn}>Login</Link>
          <Link to="/register" style={styles.registerBtn}>Register</Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section style={styles.hero}>
        <div style={styles.heroText}>
          <h1>Organize Your Job Search Efficiently</h1>
          <p>
            Track applications, monitor interviews, and manage your career journey
            with one powerful dashboard.
          </p>

          <Link to="/register" style={styles.startBtn}>
            Start Tracking
          </Link>
        </div>

        <img src={heroImg} alt="hero" style={styles.heroImg}/>
      </section>

      {/* FEATURES */}
      <section style={styles.features}>
        <Feature
          img={trackImg}
          title="Application Tracking"
          text="Store and manage all job applications easily."
        />

        <Feature
          img={interviewImg}
          title="Interview Management"
          text="Never miss interview schedules and updates."
        />

        <Feature
          img={analyticsImg}
          title="Analytics Dashboard"
          text="Visualize your progress and success rate."
        />
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        © 2026 JobTracker | MERN Stack Project
      </footer>

    </div>
  );
}

const Feature = ({ img, title, text }) => (
  <div style={styles.card}>
    <img src={img} alt="" style={styles.featureImg}/>
    <h3>{title}</h3>
    <p>{text}</p>
  </div>
);


/* ===== CSS ===== */
const styles = {
  container: {
    fontFamily: "Segoe UI",
    background: "#f4f7fb"
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 50px",
    background: "#0d6efd",
    color: "#fff",
    alignItems: "center"
  },

  navBtn: {
    marginRight: "15px",
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold"
  },

  registerBtn: {
    background: "#fff",
    color: "#0d6efd",
    padding: "8px 16px",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold"
  },

  hero: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "80px 60px",
    flexWrap: "wrap"
  },

  heroText: {
    maxWidth: "500px"
  },

  heroImg: {
    width: "420px"
  },

  startBtn: {
    display: "inline-block",
    marginTop: "20px",
    background: "#0d6efd",
    color: "#fff",
    padding: "12px 25px",
    borderRadius: "6px",
    textDecoration: "none",
    fontSize: "18px"
  },

  features: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    padding: "40px",
    flexWrap: "wrap"
  },

  card: {
    background: "#fff",
    padding: "25px",
    width: "260px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    textAlign: "center"
  },

  featureImg: {
    width: "80px",
    marginBottom: "15px"
  },

  footer: {
    textAlign: "center",
    padding: "20px",
    background: "#222",
    color: "#fff",
    marginTop: "40px"
  }
};