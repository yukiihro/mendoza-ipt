"use client";

import Layout from "../components/Layout";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("Message from:", formData);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <Layout>
      <h1 style={{ color: "#1e3a8a", marginBottom: "1rem", borderBottom: "3px solid #2563eb", paddingBottom: "0.5rem" }}>Contact Me</h1>
      
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <div style={{ flex: 1, backgroundColor: "#f9fafb", padding: "1rem", borderRadius: "8px", border: "1px solid #d1d5db" }}>
          <h3 style={{ color: "#1e3a8a" }}>Get in Touch</h3>
          <div style={{ marginBottom: "1rem" }}>
            <p style={{ color: "#374151" }}><strong>📧 Email:</strong> jmmarius23@gmail.com</p>
            <p style={{ color: "#374151" }}><strong>📍 Address:</strong> San Antonio 1, San Pablo City, Laguna</p>
          </div>
          
          <h3 style={{ color: "#1e3a8a" }}>Social Media</h3>
          <p style={{ color: "#6b7280" }}>Coming soon...</p>
        </div>

        <div style={{ flex: 1, backgroundColor: "#f9fafb", padding: "1rem", borderRadius: "8px", border: "1px solid #d1d5db" }}>
          <h3 style={{ color: "#1e3a8a" }}>Send me a message:</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "1rem" }}>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "4px", backgroundColor: "#ffffff", color: "#1f2937" }}
                required
              />
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "4px", backgroundColor: "#ffffff", color: "#1f2937" }}
                required
              />
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "4px", minHeight: "100px", backgroundColor: "#ffffff", color: "#1f2937" }}
                required
              />
            </div>
            <button type="submit" style={{
              backgroundColor: "#2563eb",
              color: "#ffffff",
              padding: "0.5rem 1rem",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold"
            }}>
              Send Message
            </button>
            {submitted && (
              <p style={{ color: "#16a34a", marginTop: "0.5rem", fontWeight: "bold" }}>✓ Message sent successfully!</p>
            )}
          </form>
        </div>
      </div>
    </Layout>
  );
}