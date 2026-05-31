export default function Footer() {
  return (
    <footer style={{
      backgroundColor: "#1f2937",
      color: "#ffffff",
      textAlign: "center",
      padding: "1.5rem",
      marginTop: "2rem"
    }}>
      <p>&copy; {new Date().getFullYear()} Juan Miguel Mendoza. All rights reserved.</p>
    </footer>
  );
}