"use client";

import Layout from "../components/Layout";

export default function Gallery() {
  const galleryItems = [
    { id: 1, title: "Coding Session", description: "Working on my portfolio project", icon: "💻", color: "#dc2626" },
    { id: 2, title: "Playing Basketball", description: "At the local court in San Pablo", icon: "🏀", color: "#3b82f6" },
    { id: 3, title: "Music Time", description: "Listening to my favorite playlist", icon: "🎵", color: "#10b981" },
    { id: 4, title: "Gaming", description: "Weekend gaming session", icon: "🎮", color: "#f59e0b" },
    { id: 5, title: "School Event", description: "At Pamantasan ng Lungsod ng San Pablo", icon: "🏫", color: "#8b5cf6" },
    { id: 6, title: "Achievement Day", description: "Receiving my Honor Student award", icon: "🏆", color: "#ec489a" }
  ];

  return (
    <Layout>
      <h1 style={{ color: "#1e3a8a", marginBottom: "1rem", borderBottom: "3px solid #2563eb", paddingBottom: "0.5rem" }}>My Gallery</h1>
      <p style={{ color: "#374151" }}>Here are some moments and activities from my life:</p>
      
      <div style={{
        display: "grid",
        gap: "1rem",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        marginTop: "1.5rem"
      }}>
        {galleryItems.map((item) => (
          <div key={item.id} style={{
            backgroundColor: item.color,
            height: "250px",
            borderRadius: "8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            textAlign: "center",
            padding: "1rem",
            transition: "transform 0.3s",
            cursor: "pointer",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>{item.icon}</div>
            <h3 style={{ margin: "0.5rem 0", color: "#ffffff" }}>{item.title}</h3>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "#f3f4f6" }}>{item.description}</p>
          </div>
        ))}
      </div>
      
      <p style={{ marginTop: "2rem", textAlign: "center", color: "#6b7280", backgroundColor: "#f3f4f6", padding: "1rem", borderRadius: "8px" }}>
        📸 More photos coming soon!
      </p>
    </Layout>
  );
}