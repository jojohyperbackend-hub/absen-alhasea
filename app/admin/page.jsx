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

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [absenData, setAbsenData] = useState([]);
  const [form, setForm] = useState({ nama: "", kelas: "", status: "absen" });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Cek login
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push("/"); 
        return;
      }
      setUser(currentUser);
      setLoading(false);
      fetchAbsen();
    });

    return () => unsubscribe();
  }, []);

  // Fetch absensi
  const fetchAbsen = async () => {
    try {
      const { data, error } = await supabase
        .from("absensi")
        .select("*")
        .order("tanggal", { ascending: false });
      if (error) throw error;
      setAbsenData(data);
    } catch (err) {
      console.error(err);
      setError("Gagal mengambil data absensi");
    }
  };

  // Handle submit (add/edit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.nama || !form.kelas || !form.status) {
      setError("Semua field wajib diisi");
      return;
    }

    try {
      if (editId) {
        // Update
        const { error } = await supabase
          .from("absensi")
          .update(form)
          .eq("id", editId);
        if (error) throw error;
        setSuccess("Absensi berhasil diupdate");
      } else {
        // Insert
        const { error } = await supabase
          .from("absensi")
          .insert([{ ...form, tanggal: new Date().toISOString() }]);
        if (error) throw error;
        setSuccess("Absensi berhasil ditambahkan");
      }

      setForm({ nama: "", kelas: "", status: "absen" });
      setEditId(null);
      fetchAbsen();
    } catch (err) {
      console.error(err);
      setError("Gagal menyimpan data");
    }
  };

  // Handle edit
  const handleEdit = (item) => {
    setForm({ nama: item.nama, kelas: item.kelas, status: item.status });
    setEditId(item.id);
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus data ini?")) return;

    try {
      const { error } = await supabase
        .from("absensi")
        .delete()
        .eq("id", id);
      if (error) throw error;
      fetchAbsen();
    } catch (err) {
      console.error(err);
      setError("Gagal menghapus data");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  if (loading) return <p className="text-black font-bold p-4">Memeriksa login...</p>;

  return (
    <div className="flex flex-col items-center mt-8 px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-5xl">
        <h1 className="text-black font-bold text-2xl mb-4 text-center">
          Dashboard Admin - Rekap Absensi
        </h1>
        <p className="text-black font-bold mb-6 text-center">
          Selamat datang, {user.displayName}!
        </p>

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white font-bold py-2 px-4 rounded mb-6 hover:bg-red-700 transition"
        >
          Logout
        </button>

        {/* Form Add/Edit */}
        <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Nama Murid"
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            className="border border-gray-300 rounded px-3 py-2 font-bold text-black"
          />
          <input
            type="text"
            placeholder="Kelas"
            value={form.kelas}
            onChange={(e) => setForm({ ...form, kelas: e.target.value })}
            className="border border-gray-300 rounded px-3 py-2 font-bold text-black"
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="border border-gray-300 rounded px-3 py-2 font-bold text-black"
          >
            <option value="absen">Absen</option>
            <option value="izin">Izin</option>
            <option value="sakit">Sakit</option>
          </select>
          <button
            type="submit"
            className="bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 transition"
          >
            {editId ? "Update" : "Tambah"}
          </button>
        </form>

        {error && <p className="text-red-600 font-bold mb-4">{error}</p>}
        {success && <p className="text-green-600 font-bold mb-4">{success}</p>}

        {/* List Absensi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {absenData.length === 0 && <p className="text-black font-bold">Belum ada data absensi</p>}
          {absenData.map((item) => (
            <div
              key={item.id}
              className="border border-gray-300 rounded-lg p-4 shadow hover:shadow-lg bg-gray-50 flex flex-col gap-2"
            >
              <p className="text-black font-bold">Nama: {item.nama}</p>
              <p className="text-black font-bold">Kelas: {item.kelas}</p>
              <p className="text-black font-bold">Status: {item.status}</p>
              <p className="text-black font-bold">Tanggal: {new Date(item.tanggal).toLocaleString()}</p>

              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="bg-yellow-500 text-white font-bold py-1 px-3 rounded hover:bg-yellow-600 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-600 text-white font-bold py-1 px-3 rounded hover:bg-red-700 transition"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
