import Layout from "../components/Layout";

export default function AboutMe() {
  return (
    <Layout>
      <h1 style={{ color: "#1e3a8a", marginBottom: "1rem", borderBottom: "3px solid #2563eb", paddingBottom: "0.5rem" }}>About Me</h1>
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <div style={{ flex: 1 }}>
          <p style={{ color: "#374151", lineHeight: "1.6" }}>Hello! I'm Juan Miguel Mendoza, a passionate beginner in the world of coding and web development.</p>
          <p style={{ color: "#374151", lineHeight: "1.6" }}>I love learning new technologies and building amazing web applications. I'm currently pursuing my college degree and improving my programming skills every day.</p>
          
          <h3 style={{ marginTop: "1.5rem", color: "#1e3a8a" }}>Personal Details:</h3>
          <ul style={{ listStyle: "none", padding: 0, color: "#374151" }}>
            <li style={{ marginBottom: "0.5rem" }}><strong>📛 Name:</strong> Juan Miguel Mendoza</li>
            <li style={{ marginBottom: "0.5rem" }}><strong>📍 Address:</strong> San Antonio 1, San Pablo City, Laguna</li>
            <li style={{ marginBottom: "0.5rem" }}><strong>📧 Email:</strong> jmmarius23@gmail.com</li>
            <li style={{ marginBottom: "0.5rem" }}><strong>🎓 Course:</strong> Information Technology</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}