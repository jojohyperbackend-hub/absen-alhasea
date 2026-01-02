"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "../lib/firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Ambil password dari .env
  const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;
  const GURU_PASSWORD = process.env.NEXT_PUBLIC_GURU_PASSWORD;

  // Login Google
  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Login Google gagal");
    }
  };

  // Submit role + password
  const handleSubmit = () => {
    if (!role) {
      setError("Pilih role terlebih dahulu");
      return;
    }

    if (!user) {
      setError("Login Google terlebih dahulu");
      return;
    }

    // Murid tidak perlu password
    if (role === "murid") {
      router.push("/murid");
      return;
    }

    // Cek password Admin/Guru
    if ((role === "admin" && password === ADMIN_PASSWORD) ||
        (role === "guru" && password === GURU_PASSWORD)) {
      if (role === "admin") router.push("/admin");
      if (role === "guru") router.push("/guru");
    } else {
      setError("Password salah");
    }
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #1E3A8A, #3B82F6)" // warna biru khas sekolah
    }}>
      <div style={{
        backgroundColor: "#ffffff",
        borderRadius: "1rem",
        padding: "3rem",
        width: "100%",
        maxWidth: "400px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "1.75rem",
          fontWeight: "700",
          marginBottom: "1rem",
          color: "#1E3A8A"
        }}>
          SMK Al-Hasea
        </h1>
        <p style={{ marginBottom: "2rem", color: "#1E40AF" }}>
          Sistem Absen Guru & Murid
        </p>

        {/* Login Google */}
        {!user && (
          <button
            onClick={loginWithGoogle}
            style={{
              backgroundColor: "#DB4437",
              color: "white",
              width: "100%",
              padding: "0.75rem",
              borderRadius: "0.5rem",
              fontWeight: "600",
              marginBottom: "1rem",
              cursor: "pointer",
              border: "none"
            }}
          >
            Login dengan Google
          </button>
        )}

        {/* Pilih role + password */}
        {user && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                padding: "0.5rem",
                borderRadius: "0.5rem",
                border: "1px solid #CBD5E1",
                fontSize: "1rem",
                fontWeight: "bold",
                color: "#000000"
              }}
            >
              <option value="">-- Pilih Role --</option>
              <option value="admin">Admin</option>
              <option value="guru">Guru</option>
              <option value="murid">Murid</option>
            </select>

            {(role === "admin" || role === "guru") && (
              <input
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  padding: "0.5rem",
                  borderRadius: "0.5rem",
                  border: "1px solid #CBD5E1",
                  fontSize: "1rem",
                  fontWeight: "bold",
                  color: "#000000"
                }}
              />
            )}

            <button
              onClick={handleSubmit}
              style={{
                backgroundColor: "#2563EB",
                color: "white",
                padding: "0.75rem",
                borderRadius: "0.5rem",
                fontWeight: "600",
                cursor: "pointer",
                border: "none"
              }}
            >
              Masuk
            </button>

            {error && <p style={{ color: "red", marginTop: "0.5rem", fontWeight: "bold" }}>{error}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
