import Navbar from "./Navbar";

export default function Header() {
  return (
    <header>
      <div style={{
        backgroundColor: "#2563eb",
        color: "#ffffff",
        textAlign: "center",
        padding: "2rem 1rem",
        marginBottom: 0
      }}>
        <h1 style={{ fontSize: "2rem", margin: 0 }}>Juan Miguel Mendoza</h1>
        <p style={{ fontSize: "1rem", marginTop: "0.5rem", marginBottom: 0 }}>Welcome to my personal portfolio website</p>
      </div>
      <Navbar />
    </header>
  );
}