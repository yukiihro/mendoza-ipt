import Layout from "../components/Layout";

export default function Skills() {
  const skills = [
    { name: "C#", level: "Beginner - 60%", width: "60%" },
    { name: "JavaScript", level: "Beginner - 55%", width: "55%" },
    { name: "HTML", level: "Beginner - 65%", width: "65%" },
    { name: "Next.js", level: "Learning - 40%", width: "40%" },
    { name: "TypeScript", level: "Learning - 35%", width: "35%" }
  ];

  return (
    <Layout>
      <h1 style={{ color: "#1e3a8a", marginBottom: "1rem", borderBottom: "3px solid #2563eb", paddingBottom: "0.5rem" }}>My Skills</h1>
      <p style={{ color: "#374151" }}>I'm currently a beginner developer with foundational knowledge in:</p>
      <div style={{ marginTop: "1.5rem" }}>
        {skills.map((skill, index) => (
          <div key={index} style={{ marginBottom: "1rem" }}>
            <strong style={{ color: "#1e3a8a" }}>{skill.name}</strong> - <span style={{ color: "#374151" }}>{skill.level}</span>
            <div style={{
              backgroundColor: "#e5e7eb",
              borderRadius: "5px",
              marginTop: "0.25rem",
              height: "25px",
              overflow: "hidden"
            }}>
              <div style={{
                backgroundColor: "#2563eb",
                width: skill.width,
                height: "25px",
                borderRadius: "5px",
                textAlign: "center",
                color: "#ffffff",
                fontSize: "0.8rem",
                lineHeight: "25px"
              }}>
                {skill.level}
              </div>
            </div>
          </div>
        ))}
      </div>
      <p style={{ marginTop: "1rem", color: "#6b7280", backgroundColor: "#f3f4f6", padding: "1rem", borderRadius: "8px" }}>
        💡 I'm actively learning and improving my coding skills every day!
      </p>
    </Layout>
  );
}