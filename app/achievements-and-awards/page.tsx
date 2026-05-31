import Layout from "../components/Layout";

export default function Achievements() {
  const achievements = [
    "🏅 Honor Student from Grade 7 to Grade 10",
    "📚 Consistent Academic Excellence Award",
    "🎯 Best in Research - Junior High School",
    "💡 Leadership Award - Senior High School"
  ];

  return (
    <Layout>
      <h1 style={{ color: "#1e3a8a", marginBottom: "1rem", borderBottom: "3px solid #2563eb", paddingBottom: "0.5rem" }}>Achievements & Awards</h1>
      
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ color: "#1e3a8a" }}>Academic Recognition:</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {achievements.map((achievement, index) => (
            <li key={index} style={{
              padding: "1rem",
              marginBottom: "0.5rem",
              backgroundColor: "#fef3c7",
              borderRadius: "8px",
              borderLeft: "4px solid #d97706",
              color: "#374151"
            }}>
              {achievement}
            </li>
          ))}
        </ul>
      </div>
      
      <div style={{ backgroundColor: "#f3f4f6", padding: "1rem", borderRadius: "8px" }}>
        <h3 style={{ color: "#1e3a8a" }}>About My Achievements:</h3>
        <p style={{ color: "#374151" }}>I was consistently recognized as an Honor Student throughout my Junior High School years (Grade 7-10) at Liceo De San Pablo. This achievement reflects my dedication to academic excellence and hard work.</p>
      </div>
    </Layout>
  );
}