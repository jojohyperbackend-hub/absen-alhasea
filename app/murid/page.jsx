"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "../../lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { createClient } from "@supabase/supabase-js";

// Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function MuridPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [status, setStatus] = useState("absen"); // absen, izin, sakit
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Cek login Google
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push("/"); // redirect ke login
        return;
      }
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  // Submit ke Supabase
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!nama || !kelas) {
      setError("Nama dan kelas wajib diisi!");
      return;
    }

    try {
      const { data, error: supaError } = await supabase
        .from("absensi") // pastikan tabel 'absensi' sudah ada
        .insert([{ 
          nama, 
          kelas, 
          status, 
          email: user.email, 
          tanggal: new Date().toISOString() 
        }]);

      if (supaError) throw supaError;

      setSuccess("Absensi berhasil dikirim!");
      setNama("");
      setKelas("");
      setStatus("absen");
    } catch (err) {
      console.error(err);
      setError("Gagal mengirim data ke Supabase");
    }
  };

  // Logout
  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  if (loading) return <p className="text-black font-bold p-4">Memeriksa login...</p>;

  return (
    <div className="flex justify-center mt-8">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-black font-bold text-2xl mb-4 text-center">
          Dashboard Murid
        </h1>
        <p className="text-black font-bold mb-6 text-center">
          Selamat datang, {user.displayName}!
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Nama Murid"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 font-bold text-black"
          />

          <input
            type="text"
            placeholder="Kelas"
            value={kelas}
            onChange={(e) => setKelas(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 font-bold text-black"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 font-bold text-black"
          >
            <option value="absen">Absen</option>
            <option value="izin">Izin</option>
            <option value="sakit">Sakit</option>
          </select>

          <button
            type="submit"
            className="bg-blue-600 text-white font-bold py-2 rounded hover:bg-blue-700 transition"
          >
            Kirim Absensi
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="bg-red-600 text-white font-bold py-2 rounded hover:bg-red-700 transition"
          >
            Logout
          </button>

          {error && <p className="text-red-600 font-bold">{error}</p>}
          {success && <p className="text-green-600 font-bold">{success}</p>}
        </form>
      </div>
    </div>
  );
}
