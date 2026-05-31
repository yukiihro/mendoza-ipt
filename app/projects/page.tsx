import Layout from "../components/Layout";

export default function Projects() {
  const projects = [
    { title: "Portfolio Website", description: "Personal portfolio website built with Next.js", tech: "Next.js, TypeScript, React" },
    { title: "Student Management System", description: "Basic CRUD application for student records", tech: "C#, .NET, SQL" },
    { title: "To-Do List App", description: "Simple task management web app", tech: "HTML, CSS, JavaScript" }
  ];

  return (
    <Layout>
      <h1 style={{ color: "#1e3a8a", marginBottom: "1rem", borderBottom: "3px solid #2563eb", paddingBottom: "0.5rem" }}>My Projects</h1>
      <p style={{ color: "#374151" }}>Here are some projects I've worked on:</p>
      
      <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", marginTop: "1.5rem" }}>
        {projects.map((project, index) => (
          <div key={index} style={{
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            padding: "1rem",
            backgroundColor: "#f9fafb",
            boxShadow: "0 1px 2px rgba(0,0,0,0.05)"
          }}>
            <h3 style={{ color: "#1e3a8a", marginBottom: "0.5rem" }}>{project.title}</h3>
            <p style={{ color: "#374151" }}>{project.description}</p>
            <small style={{ color: "#6b7280", backgroundColor: "#e5e7eb", padding: "0.25rem 0.5rem", borderRadius: "4px", display: "inline-block" }}>
              🛠️ {project.tech}
            </small>
          </div>
        ))}
      </div>
    </Layout>
  );
}