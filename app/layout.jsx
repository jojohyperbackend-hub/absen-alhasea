// app/layout.jsx
import "./styles/globals.css";
import Footer from "./components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body style={{
        minHeight: "100vh",           // pastikan full layar
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", // biru khas sekolah
        margin: 0,
        padding: 0,
        fontFamily: "sans-serif",
        color: "#ffffff",             // teks default putih agar kontras
        overflowX: "hidden"           // hindari scroll horizontal
      }}>
        {/* Main content */}
        <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {children}
        </main>

        {/* Footer tetap di bawah */}
        <Footer />
      </body>
    </html>
  );
}
