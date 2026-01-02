"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "../../lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function GuruPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [muridData, setMuridData] = useState([]);
  const [absenData, setAbsenData] = useState([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) return router.push("/");
      setUser(u);
      setLoading(false);
      fetchMurid();
      fetchAbsen();
    });
    return () => unsub();
  }, []);

  const fetchMurid = async () => {
    const { data } = await supabase.from("murid").select("*").order("nama");
    setMuridData(data || []);
  };

  const fetchAbsen = async () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const { data } = await supabase
      .from("absensi")
      .select("*")
      .gte("tanggal", today.toISOString())
      .order("tanggal");
    setAbsenData(data || []);
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  const handleAbsen = async (murid, status) => {
    await supabase.from("absensi").insert({
      nama: murid.nama,
      kelas: murid.kelas,
      status,
      tanggal: new Date().toISOString()
    });
    fetchAbsen();
  };

  const handleKeputusan = async (id, status) => {
    await supabase.from("absensi").update({ status }).eq("id", id);
    fetchAbsen();
  };

  const handleUndo = async (id) => {
    await supabase.from("absensi").delete().eq("id", id);
    fetchAbsen();
  };

  if (loading) return <p className="font-bold text-black p-4">Loading...</p>;

  return (
    <div className="px-6 py-10 max-w-6xl mx-auto">
      <h1 className="text-black font-bold text-2xl text-center mb-2">
        Dashboard Guru
      </h1>
      <p className="text-black font-bold text-center mb-6">
        Selamat datang, {user.displayName}
      </p>

      <button
        onClick={handleLogout}
        className="bg-red-600 text-white font-bold px-4 py-2 rounded mb-8"
      >
        Logout
      </button>

      {/* ABSEN */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {muridData.map((m) => (
          <div key={m.id} className="border rounded-xl p-4 shadow bg-gray-50">
            <p className="font-bold text-black mb-2">
              {m.nama} ({m.kelas})
            </p>
            <div className="flex flex-col gap-2">
              <button onClick={() => handleAbsen(m, "hadir")} className="bg-green-600 text-white font-bold py-1 rounded">
                Hadir
              </button>
              <button onClick={() => handleAbsen(m, "izin")} className="bg-yellow-500 text-white font-bold py-1 rounded">
                Izin
              </button>
              <button onClick={() => handleAbsen(m, "sakit")} className="bg-blue-600 text-white font-bold py-1 rounded">
                Sakit
              </button>
              <button onClick={() => handleAbsen(m, "bolos")} className="bg-red-600 text-white font-bold py-1 rounded">
                Bolos
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* REKAP */}
      <h2 className="text-black font-bold text-xl mb-4">Rekap Absensi</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {absenData.map((a) => (
          <div key={a.id} className="border rounded-xl p-4 shadow bg-gray-50">
            <p
              className={`font-bold ${
                a.status === "tidak_diterima"
                  ? "text-red-600 line-through"
                  : "text-black"
              }`}
            >
              {a.nama} ({a.kelas})
            </p>

            <p className="font-bold text-black mb-3">
              Status: {a.status}
            </p>

            {/* TOMBOL DI BAWAH */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleKeputusan(a.id, "diterima")}
                className="bg-green-700 text-white font-bold px-3 py-1 rounded"
              >
                IYA
              </button>
              <button
                onClick={() => handleKeputusan(a.id, "tidak_diterima")}
                className="bg-red-700 text-white font-bold px-3 py-1 rounded"
              >
                TIDAK
              </button>
              <button
                onClick={() => handleUndo(a.id)}
                className="bg-gray-500 text-white font-bold px-3 py-1 rounded"
              >
                Undo
              </button>
            </div>

            {a.status === "diterima" && (
              <p className="font-bold text-green-700 mt-2">DITERIMA</p>
            )}
            {a.status === "tidak_diterima" && (
              <p className="font-bold text-red-700 mt-2">
                MAAF KAMU TIDAK DITERIMA
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
