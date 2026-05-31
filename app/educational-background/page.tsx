import Layout from "../components/Layout";

export default function EducationalBackground() {
  const education = [
    { level: "Elementary", school: "Nino Jesus Science Oriented Montessori School", year: "2012-2018" },
    { level: "Junior High School", school: "Liceo De San Pablo", year: "2018-2022" },
    { level: "Senior High School", school: "Liceo De San Pablo", year: "2022-2024" },
    { level: "College", school: "Pamantasan ng Lungsod ng San Pablo", year: "2024-Present" }
  ];

  return (
    <Layout>
      <h1 style={{ color: "#1e3a8a", marginBottom: "1rem", borderBottom: "3px solid #2563eb", paddingBottom: "0.5rem" }}>Educational Background</h1>
      {education.map((edu, index) => (
        <div key={index} style={{
          borderLeft: "4px solid #2563eb",
          padding: "1rem",
          marginBottom: "1rem",
          backgroundColor: "#f9fafb",
          borderRadius: "0 8px 8px 0",
          boxShadow: "0 1px 2px rgba(0,0,0,0.05)"
        }}>
          <h3 style={{ color: "#1e3a8a" }}>{edu.level}</h3>
          <p style={{ color: "#374151", fontWeight: "500" }}>{edu.school}</p>
          <small style={{ color: "#6b7280" }}>📅 {edu.year}</small>
        </div>
      ))}
    </Layout>
  );
}