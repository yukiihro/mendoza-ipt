import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ 
      minHeight: "100vh", 
      display: "flex", 
      flexDirection: "column",
      backgroundColor: "#f3f4f6"
    }}>
      <Header />
      <main style={{ 
        flex: 1, 
        maxWidth: "1200px", 
        margin: "0 auto", 
        padding: "2rem 1rem", 
        width: "100%",
        backgroundColor: "#ffffff",
        borderRadius: "8px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        marginTop: "1rem",
        marginBottom: "1rem"
      }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}