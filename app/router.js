// app/router.js
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Fungsi proteksi route berdasarkan role
export function useRoleRedirect(userRole) {
  const router = useRouter();

  useEffect(() => {
    if (!userRole) {
      // Belum login, redirect ke login page
      router.push("/page");
      return;
    }

    // Redirect sesuai role
    switch (userRole) {
      case "admin":
        router.push("/admin");
        break;
      case "guru":
        router.push("/guru");
        break;
      case "murid":
        router.push("/murid");
        break;
      default:
        // Role tidak valid → redirect login
        router.push("/page");
    }
  }, [userRole, router]);
}
