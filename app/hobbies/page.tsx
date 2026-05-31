import Layout from "../components/Layout";

export default function Hobbies() {
  const hobbies = [
    { name: "Music", emoji: "🎵", description: "Listening to various genres and playing instruments" },
    { name: "Gaming", emoji: "🎮", description: "Playing online and offline video games" },
    { name: "Basketball", emoji: "🏀", description: "Playing basketball during free time" }
  ];

  return (
    <Layout>
      <h1 style={{ color: "#1e3a8a", marginBottom: "1rem", borderBottom: "3px solid #2563eb", paddingBottom: "0.5rem" }}>My Hobbies</h1>
      <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
        {hobbies.map((hobby, index) => (
          <div key={index} style={{
            backgroundColor: "#ffffff",
            padding: "1.5rem",
            borderRadius: "8px",
            textAlign: "center",
            border: "1px solid #d1d5db",
            boxShadow: "0 1px 2px rgba(0,0,0,0.05)"
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>{hobby.emoji}</div>
            <h3 style={{ color: "#1e3a8a" }}>{hobby.name}</h3>
            <p style={{ color: "#374151" }}>{hobby.description}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
}