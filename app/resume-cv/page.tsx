"use client";

import Layout from "../components/Layout";

export default function Resume() {
  return (
    <Layout>
      <h1 style={{ color: "#1e3a8a", marginBottom: "1rem", borderBottom: "3px solid #2563eb", paddingBottom: "0.5rem" }}>Resume / CV</h1>
      
      <div style={{ backgroundColor: "#ffffff", padding: "1.5rem", borderRadius: "8px", border: "1px solid #d1d5db" }}>
        
        <div style={{ marginBottom: "2rem", textAlign: "center", borderBottom: "2px solid #2563eb", paddingBottom: "1rem" }}>
          <h2 style={{ color: "#1e3a8a", marginBottom: "0.5rem" }}>Juan Miguel Mendoza</h2>
          <p style={{ color: "#1f2937" }}>📍 San Antonio 1, San Pablo City, Laguna</p>
          <p style={{ color: "#1f2937" }}>📧 jmmarius23@gmail.com</p>
        </div>

        <div style={{ marginBottom: "2rem" }}>
          <h3 style={{ color: "#1e3a8a", borderLeft: "4px solid #2563eb", paddingLeft: "0.5rem", marginBottom: "1rem" }}>🎓 Education</h3>
          
          <div style={{ marginBottom: "1.5rem", paddingLeft: "1rem", backgroundColor: "#f3f4f6", padding: "1rem", borderRadius: "8px" }}>
            <p style={{ margin: 0 }}>
              <strong style={{ color: "#1e3a8a", fontSize: "1.1rem" }}>College (2024-Present)</strong>
              <br />
              <span style={{ color: "#1f2937", fontWeight: "500" }}>Pamantasan ng Lungsod ng San Pablo</span>
              <br />
              <span style={{ color: "#374151" }}>Bachelor of Science in Information Technology</span>
            </p>
          </div>
          
          <div style={{ marginBottom: "1.5rem", paddingLeft: "1rem", backgroundColor: "#f3f4f6", padding: "1rem", borderRadius: "8px" }}>
            <p style={{ margin: 0 }}>
              <strong style={{ color: "#1e3a8a", fontSize: "1.1rem" }}>Senior High School (2022-2024)</strong>
              <br />
              <span style={{ color: "#1f2937", fontWeight: "500" }}>Liceo De San Pablo</span>
            </p>
          </div>
          
          <div style={{ marginBottom: "1.5rem", paddingLeft: "1rem", backgroundColor: "#f3f4f6", padding: "1rem", borderRadius: "8px" }}>
            <p style={{ margin: 0 }}>
              <strong style={{ color: "#1e3a8a", fontSize: "1.1rem" }}>Junior High School (2018-2022)</strong>
              <br />
              <span style={{ color: "#1f2937", fontWeight: "500" }}>Liceo De San Pablo</span>
            </p>
          </div>
          
          <div style={{ paddingLeft: "1rem", backgroundColor: "#f3f4f6", padding: "1rem", borderRadius: "8px" }}>
            <p style={{ margin: 0 }}>
              <strong style={{ color: "#1e3a8a", fontSize: "1.1rem" }}>Elementary (2012-2018)</strong>
              <br />
              <span style={{ color: "#1f2937", fontWeight: "500" }}>Nino Jesus Science Oriented Montessori School</span>
            </p>
          </div>
        </div>

        <div style={{ marginBottom: "2rem" }}>
          <h3 style={{ color: "#1e3a8a", borderLeft: "4px solid #2563eb", paddingLeft: "0.5rem", marginBottom: "1rem" }}>💻 Skills</h3>
          <ul style={{ color: "#1f2937", paddingLeft: "2rem", backgroundColor: "#f3f4f6", padding: "1rem 1rem 1rem 2rem", borderRadius: "8px", margin: 0 }}>
            <li style={{ marginBottom: "0.25rem" }}><strong>C#</strong> - Beginner</li>
            <li style={{ marginBottom: "0.25rem" }}><strong>JavaScript</strong> - Beginner</li>
            <li style={{ marginBottom: "0.25rem" }}><strong>HTML</strong> - Beginner</li>
          </ul>
        </div>

        <div style={{ marginBottom: "2rem" }}>
          <h3 style={{ color: "#1e3a8a", borderLeft: "4px solid #2563eb", paddingLeft: "0.5rem", marginBottom: "1rem" }}>🏆 Achievements</h3>
          <ul style={{ color: "#1f2937", paddingLeft: "2rem", backgroundColor: "#f3f4f6", padding: "1rem 1rem 1rem 2rem", borderRadius: "8px", margin: 0 }}>
            <li style={{ marginBottom: "0.25rem" }}>Honor Student (Grade 7-10)</li>
            <li style={{ marginBottom: "0.25rem" }}>Consistent Academic Excellence Award</li>
          </ul>
        </div>

        <div>
          <h3 style={{ color: "#1e3a8a", borderLeft: "4px solid #2563eb", paddingLeft: "0.5rem", marginBottom: "1rem" }}>🎯 Hobbies & Interests</h3>
          <ul style={{ color: "#1f2937", paddingLeft: "2rem", backgroundColor: "#f3f4f6", padding: "1rem 1rem 1rem 2rem", borderRadius: "8px", margin: 0 }}>
            <li style={{ marginBottom: "0.25rem" }}>Music</li>
            <li style={{ marginBottom: "0.25rem" }}>Gaming</li>
            <li style={{ marginBottom: "0.25rem" }}>Basketball</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}