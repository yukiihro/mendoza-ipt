"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      backgroundColor: "#1f2937",
      padding: "0.75rem",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        flexWrap: "wrap",
        gap: "0.5rem",
        justifyContent: "center",
        alignItems: "center"
      }}>
        <Link href="/home" style={{ color: "#ffffff", textDecoration: "none", padding: "0.5rem 0.75rem", fontWeight: "500", backgroundColor: "#374151", borderRadius: "5px", fontSize: "0.9rem" }}>Home</Link>
        <Link href="/about-me" style={{ color: "#ffffff", textDecoration: "none", padding: "0.5rem 0.75rem", fontWeight: "500", backgroundColor: "#374151", borderRadius: "5px", fontSize: "0.9rem" }}>About</Link>
        <Link href="/skills" style={{ color: "#ffffff", textDecoration: "none", padding: "0.5rem 0.75rem", fontWeight: "500", backgroundColor: "#374151", borderRadius: "5px", fontSize: "0.9rem" }}>Skills</Link>
        <Link href="/projects" style={{ color: "#ffffff", textDecoration: "none", padding: "0.5rem 0.75rem", fontWeight: "500", backgroundColor: "#374151", borderRadius: "5px", fontSize: "0.9rem" }}>Projects</Link>
        <Link href="/hobbies" style={{ color: "#ffffff", textDecoration: "none", padding: "0.5rem 0.75rem", fontWeight: "500", backgroundColor: "#374151", borderRadius: "5px", fontSize: "0.9rem" }}>Hobbies</Link>
        <Link href="/educational-background" style={{ color: "#ffffff", textDecoration: "none", padding: "0.5rem 0.75rem", fontWeight: "500", backgroundColor: "#374151", borderRadius: "5px", fontSize: "0.9rem" }}>Education</Link>
        <Link href="/achievements-and-awards" style={{ color: "#ffffff", textDecoration: "none", padding: "0.5rem 0.75rem", fontWeight: "500", backgroundColor: "#374151", borderRadius: "5px", fontSize: "0.9rem" }}>Achievements</Link>
        <Link href="/resume-cv" style={{ color: "#ffffff", textDecoration: "none", padding: "0.5rem 0.75rem", fontWeight: "500", backgroundColor: "#374151", borderRadius: "5px", fontSize: "0.9rem" }}>Resume</Link>
        <Link href="/contact" style={{ color: "#ffffff", textDecoration: "none", padding: "0.5rem 0.75rem", fontWeight: "500", backgroundColor: "#374151", borderRadius: "5px", fontSize: "0.9rem" }}>Contact</Link>
        <Link href="/gallery" style={{ color: "#ffffff", textDecoration: "none", padding: "0.5rem 0.75rem", fontWeight: "500", backgroundColor: "#374151", borderRadius: "5px", fontSize: "0.9rem" }}>Gallery</Link>
      </div>
    </nav>
  );
}