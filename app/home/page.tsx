import Layout from "../components/Layout";

export default function HomePage() {
  return (
    <Layout>
      <section style={{ textAlign: "center", padding: "3rem 0" }}>
        <h1 style={{ fontSize: "3rem", color: "#1e3a8a", marginBottom: "1rem" }}>Hi, I'm Juan Miguel Mendoza</h1>
        <p style={{ fontSize: "1.2rem", color: "#374151", marginTop: "1rem" }}>
          Welcome to my personal portfolio website
        </p>
        <p style={{ fontSize: "1rem", color: "#6b7280", marginTop: "0.5rem" }}>
          From San Antonio 1, San Pablo City, Laguna
        </p>
        <div style={{ marginTop: "2rem" }}>
          <a href="/about-me" style={{
            backgroundColor: "#2563eb",
            color: "#ffffff",
            padding: "0.75rem 1.5rem",
            textDecoration: "none",
            borderRadius: "5px",
            display: "inline-block",
            fontWeight: "bold"
          }}>
            Learn More About Me
          </a>
        </div>
      </section>
    </Layout>
  );
}