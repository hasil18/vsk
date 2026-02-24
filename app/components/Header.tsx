"use client";
import Link from "next/link";
import React, { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header style={styles.header}>
        {/* Logo */}
        <div style={styles.logoContainer}>
          <Link href="/">
            <img
              src="/vsklogo.png"
              alt="VSK Constructions"
              style={styles.logo}
            />
          </Link>
        </div>

        {/* Hamburger */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

        {/* Navigation */}
        <nav className={`nav ${menuOpen ? "open" : ""}`}>
          <Link href="/" style={styles.link}>Home</Link>
          <Link href="/about" style={styles.link}>About</Link>
          <Link href="/services" style={styles.link}>Services</Link>
          <Link href="/contact" style={styles.link}>Contact</Link>
        </nav>
      </header>

      <div style={{ height: "120px" }} />

      {/* Responsive CSS */}
      <style jsx>{`
        .hamburger {
          display: none;
          font-size: 28px;
          cursor: pointer;
          color: white;
        }

        .nav {
          display: flex;
          align-items: center;
          transition: all 0.3s ease;
        }

        @media (max-width: 768px) {
          .hamburger {
            display: block;
          }

          .nav {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: #111;
            flex-direction: column;
            overflow: hidden;
            max-height: 0;
            transition: max-height 0.4s ease;
          }

          .nav.open {
            max-height: 300px;
          }

          .nav a {
            margin: 15px 0 !important;
          }
        }
      `}</style>
    </>
  );
}

const styles: {
  header: React.CSSProperties;
  logoContainer: React.CSSProperties;
  logo: React.CSSProperties;
  link: React.CSSProperties;
} = {
  header: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    zIndex: 1000,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 20px",
    backgroundColor: "#111",
    color: "#fff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
  },

  logoContainer: {
    flexShrink: 0,
  },

  logo: {
    height: "60px",
    cursor: "pointer",
    display: "block",
  },

  link: {
    marginLeft: "20px",
    marginTop: "10px",
    color: "#fff",
    textDecoration: "none",
    fontWeight: 500,
  },
};