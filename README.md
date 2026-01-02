# 📘 Sistem Absensi SMK Al-Hasea

---

## 🇮🇩 Dokumentasi (Bahasa Indonesia)

### 📌 Deskripsi Proyek
Sistem Absensi SMK Al-Hasea adalah aplikasi web berbasis **Next.js App Router** yang digunakan untuk mengelola absensi **Admin, Guru, dan Murid** secara digital. Sistem ini menggunakan **Firebase Authentication (Google Login)** dan **Supabase** sebagai database utama.

Aplikasi ini dirancang sederhana, tegas, dan mudah digunakan dalam lingkungan sekolah.

---

### 🧩 Role Pengguna
1. **Admin**
   - Melihat seluruh rekap absensi
   - Edit, hapus, dan koreksi data absensi

2. **Guru**
   - Melakukan absensi murid (Hadir, Izin, Sakit, Bolos)
   - Memberi keputusan Diterima / Tidak Diterima
   - Undo absensi jika terjadi kesalahan

3. **Murid**
   - Melakukan absensi mandiri
   - Mengajukan izin atau sakit

---

### 🔐 Alur Login
- Login menggunakan **Google Authentication**
- Pilih role: Admin / Guru / Murid
- Admin & Guru menggunakan password tambahan (via ENV)
- Murid langsung masuk tanpa password

---

### 🔄 Flowchart Sistem

```text
[ Login Google ]
        ↓
[ Pilih Role ]
        ↓
┌───────────────┐
│ Admin         │ → Rekap & Edit Absensi
│ Guru          │ → Absen Murid & Keputusan
│ Murid         │ → Absen / Izin / Sakit
└───────────────┘
```

---

### 🗃️ Skema Tabel Supabase

#### 📄 Tabel: murid
| Kolom   | Tipe   | Keterangan          |
|--------|--------|---------------------|
| id     | int    | Primary Key         |
| nama   | text   | Nama murid          |
| kelas  | text   | Kelas murid         |
| email  | text   | Email Google murid  |

#### 📄 Tabel: absensi
| Kolom    | Tipe      | Keterangan                        |
|---------|-----------|-----------------------------------|
| id      | int       | Primary Key                       |
| nama    | text      | Nama murid                        |
| kelas   | text      | Kelas murid                       |
| status  | text      | hadir / izin / sakit / bolos / diterima / tidak_diterima |
| tanggal | timestamp | Waktu absensi                     |

---

### 🛠️ Tech Stack
- Next.js 16 (App Router)
- Tailwind CSS
- Firebase Authentication
- Supabase (PostgreSQL)

---

## 🇬🇧 Documentation (English)

### 📌 Project Description
SMK Al-Hasea Attendance System is a web-based application built with **Next.js App Router** to manage attendance for **Admins, Teachers, and Students**.

It uses **Firebase Google Authentication** for login and **Supabase** as the primary database.

---

### 🧩 User Roles
1. **Admin**
   - View all attendance records
   - Edit, delete, and correct attendance data

2. **Teacher**
   - Mark student attendance (Present, Permission, Sick, Absent)
   - Approve or Reject attendance
   - Undo attendance records

3. **Student**
   - Submit attendance
   - Request permission or sick leave

---

### 🔐 Authentication Flow
- Login via Google Authentication
- Select role: Admin / Teacher / Student
- Admin & Teacher require additional password (ENV-based)
- Students can proceed without password

---

### 🔄 System Flowchart

```text
[ Google Login ]
        ↓
[ Select Role ]
        ↓
┌───────────────┐
│ Admin         │ → Attendance Management
│ Teacher       │ → Student Attendance
│ Student       │ → Self Attendance
└───────────────┘
```

---

### 🗃️ Supabase Table Schema

#### 📄 Table: murid
| Column | Type | Description        |
|-------|------|--------------------|
| id    | int  | Primary Key        |
| nama  | text | Student name       |
| kelas | text | Student class      |
| email | text | Google email       |

#### 📄 Table: absensi
| Column  | Type      | Description                              |
|--------|-----------|------------------------------------------|
| id     | int       | Primary Key                              |
| nama   | text      | Student name                             |
| kelas  | text      | Student class                            |
| status | text      | present / permission / sick / absent / accepted / rejected |
| tanggal| timestamp | Attendance timestamp                    |

---

### 🛠️ Tech Stack
- Next.js 16 (App Router)
- Tailwind CSS
- Firebase Authentication
- Supabase (PostgreSQL)

---

### ✅ Notes
- No database schema modification is required
- All access control handled on frontend logic
- Designed for school internal usage

---

© SMK Al-Hasea – Attendance System

