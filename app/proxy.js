// app/proxy.js
import { supabase } from "../lib/supabase";

// Fungsi untuk proteksi data/dashboard backend
export async function checkRoleAccess(userId, requiredRole) {
  // Ambil data user dari Supabase
  const { data, error } = await supabase
    .from("users")
    .select("role")
    .eq("id", userId)
    .single();

  if (error) {
    console.error("Error fetching user role:", error.message);
    return false;
  }

  // Cek role
  if (data.role !== requiredRole) {
    console.warn(`Unauthorized access attempt by user ${userId}`);
    return false;
  }

  return true;
}

// Contoh fungsi proteksi path/dashboard
export function protectPath(userRole, allowedRoles = []) {
  if (!allowedRoles.includes(userRole)) {
    // Role tidak diizinkan → redirect / blokir
    return false;
  }
  return true;
}
