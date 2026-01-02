// app/components/Footer.jsx
export default function Footer() {
  return (
    <footer style={{
      backgroundColor: "#1F2937", // dark gray
      color: "#FFFFFF",
      textAlign: "center",
      padding: "1rem",
      marginTop: "auto"
    }}>
      <p style={{ fontSize: "0.875rem" }}>
        &copy; {new Date().getFullYear()} Recap Absen SMK Al-Hasea. All rights reserved.
      </p>
    </footer>
  );
}
