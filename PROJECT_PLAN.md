# Blueprint Proyek Akhir Rekayasa Perangkat Lunak (RPL)
## Sistem Informasi Manajemen SDM Kantoran (HRIS) — **NusaHR**

Dokumen ini menjadi panduan utama (*single source of truth*) dalam perancangan, pengembangan, pengujian, hingga penyusunan laporan tugas akhir mata kuliah **Rekayasa Perangkat Lunak**.

---

## 1. Gambaran Umum & Studi Kasus

| Aspek | Detail |
| :--- | :--- |
| **Nama Aplikasi** | **NusaHR** (*Office Human Resource Information System*) |
| **Studi Kasus** | **PT Nusantara Digital Solusi** (Perusahaan kantoran skala menengah, jam kerja Senin–Jumat, 08:00–17:00 WIB, toleransi keterlambatan 15 menit) |
| **Masalah Nyata (*Real Case*)** | Pengelolaan data karyawan, pengajuan cuti/lembur/*reimbursement*, pemantauan masa kontrak/*probation*, dan rekap penggajian masih dilakukan secara manual lewat WhatsApp dan spreadsheet Excel. Akibatnya sering terjadi salah hitung gaji/lembur, kuota cuti tidak transparan, bukti transfer/struk tercecer, serta keterlambatan evaluasi masa *probation*. |
| **Solusi Utama** | Sistem informasi berbasis web terintegrasi dengan konsep ***Employee Self-Service* (ESS)**, ***Multi-Level Approval*** (Manager → HRD), perhitungan ***Payroll* otomatis** berbasis data kehadiran/lembur/*reimbursement*, serta **Evaluasi Kinerja (KPI)** berkala. |
| **Metode Pengembangan RPL** | *Waterfall* atau *Iterative/Agile* (dapat disesuaikan dengan ketentuan dosen pada laporan akhir). |

---

## 2. Arsitektur & *Tech Stack*

| Lapisan | Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Backend** | **Laravel 12 / 11 (PHP 8.3)** | Framework MVC yang matang, kuat di validasi, autentikasi, ORM (Eloquent), *middleware* RBAC, serta mudah dijelaskan di dokumentasi RPL. |
| **Frontend** | **Inertia.js + React (Vite) + Tailwind CSS** | Menggabungkan kesederhanaan *routing/controller* Laravel dengan pengalaman *Single Page Application* (SPA) modern tanpa kerumitan REST API/CORS terpisah. |
| **Database** | **MySQL (Laragon)** | Relasional, stabil, mudah divisualisasikan ke ERD, dan sudah tersedia di lingkungan lokal. |
| **Visualisasi & Ikon** | **Recharts** + **Lucide React** | Grafik analitik kehadiran/payroll yang tajam serta ikon antarmuka yang bersih dan konsisten. |
| **Ekspor Dokumen** | **Laravel DomPDF** (`barryvdh/laravel-dompdf`) + CSV Export | Menghasilkan Slip Gaji PDF resmi per karyawan serta laporan rekap absensi & penggajian. |

---

## 3. Aktor & Matriks Hak Akses (*Role-Based Access Control*)

Sistem memiliki **3 role utama** yang jelas batas tanggung jawabnya:

1. **HRD / Admin (`hrd`)**: Pengelola penuh master data perusahaan, karyawan, hari libur, persetujuan tahap akhir (Tahap 2), pemrosesan *payroll*, dan pelaporan.
2. **Manager / Kepala Divisi (`manager`)**: Atasan langsung di suatu departemen. Memantau kehadiran timnya, memproses persetujuan tahap awal (Tahap 1) untuk bawahannya, serta mengisi evaluasi kinerja (KPI) timnya.
3. **Karyawan (`employee`)**: Melakukan presensi harian, memantau kuota cuti, mengajukan cuti/izin/lembur/*reimbursement*, melihat pengumuman, hasil KPI, dan mengunduh slip gaji PDF.

| Modul / Fitur | HRD (`hrd`) | Manager (`manager`) | Karyawan (`employee`) |
| :--- | :---: | :---: | :---: |
| Master Departemen, Jabatan, & Hari Libur | CRUD | Lihat | — |
| Manajemen Data Karyawan & Kontrak | CRUD + Alert | Lihat Tim Divisi | Lihat Profil Sendiri |
| Pengumuman Kantor | CRUD | Lihat | Lihat |
| Presensi Harian (*Clock-In/Out*) | Lihat Semua + Rekap | Absen + Lihat Tim | Absen + Histori Sendiri |
| Pengajuan Cuti, Lembur, *Reimbursement* | Ajukan + **Approval Tahap 2** | Ajukan + **Approval Tahap 1 (Tim)** | Ajukan + Pantau Status |
| *Payroll* (Generate & Kunci Gaji) | Generate, Edit Draft, Finalize | Lihat Slip Sendiri | Lihat & Unduh Slip Sendiri |
| Evaluasi Kinerja (KPI) | Lihat Semua & Finalisasi | Input Penilaian Tim | Lihat Hasil Sendiri |
| Ekspor Laporan (PDF/CSV) | Semua Laporan | — | Slip Gaji PDF |

---

## 4. Spesifikasi Lengkap 6 Modul Fitur

### Modul 1: *Core HR* & Manajemen Organisasi
- **Master Departemen & Jabatan:** Pengelolaan nama departemen, jabatan, gaji pokok standar, dan tunjangan jabatan.
- **Database Karyawan Lengkap:** NIP otomatis/unik, data pribadi, departemen, jabatan, **atasan langsung (`manager_id`)**, status kepegawaian (`probation`, `contract`, `permanent`), tanggal mulai kerja, tanggal berakhir kontrak, gaji pokok, tunjangan tetap, dan kuota cuti tahunan (default 12 hari).
- **Notifikasi Kontrak / *Probation* Hampir Habis:** Banner/kartu peringatan otomatis di dashboard HRD bagi karyawan berstatus `probation` atau `contract` dengan sisa masa aktif **≤ 30 hari**.
- **Papan Pengumuman Kantor:** HRD memublikasikan informasi internal (kebijakan, libur, agenda kantor) yang tampil di dashboard seluruh karyawan.

### Modul 2: Presensi & Pengaturan Jam Kerja
- ***Clock-In* & *Clock-Out* Real-Time:** Karyawan mencatat kehadiran harian sekali per hari dengan pilihan mode kerja (`WFO`, `WFH`, `Dinas Luar`) serta catatan opsional.
- **Deteksi Keterlambatan Otomatis:**
  - Jam masuk standar: **08:00 WIB** (toleransi sampai **08:15 WIB**).
  - *Clock-in* > 08:15 otomatis berstatus `late` dan menghitung durasi `late_minutes`.
  - Jam pulang standar: **17:00 WIB**.
- **Kalender Hari Libur Nasional:** Hari libur yang didaftarkan HRD tidak dihitung sebagai hari kerja efektif dan tidak memotong kuota cuti karyawan saat pengajuan cuti melintasi tanggal libur.
- **Rekap Kehadiran Bulanan:** Ringkasan jumlah Hadir, Terlambat, Izin/Sakit, Cuti, dan *Alpha* per karyawan per bulan.

### Modul 3: *Employee Self-Service* (ESS) & *Multi-Level Approval*
Seluruh pengajuan menggunakan mesin status (*state machine*) 2 tahap:
- **Alur Normal (Karyawan dengan Manager):**
  `pending_manager` → *(Disetujui Manager)* → `pending_hrd` → *(Disetujui HRD)* → `approved`
- **Alur Penolakan:** Dapat ditolak di tahap Manager maupun tahap HRD menjadi `rejected` dengan **wajib mengisi catatan alasan penolakan**.
- **Alur Khusus (Manager / Tanpa Atasan Langsung):** Langsung masuk ke `pending_hrd` agar tidak menyetujui pengajuannya sendiri.

Jenis pengajuan dalam modul ini:
1. **Cuti & Izin/Sakit (`leave_requests`):**
   - Tipe: `annual` (Cuti Tahunan), `sick` (Sakit — mendukung upload surat dokter), `personal` (Izin Khusus).
   - Validasi otomatis: menghitung jumlah hari kerja (mengabaikan Sabtu, Minggu, dan Hari Libur Nasional) serta mengecek kecukupan sisa `leave_quota` sebelum disubmit.
   - Saat berstatus `approved` oleh HRD: kuota cuti tahunan otomatis berkurang dan tanggal terkait otomatis tercatat pada tabel presensi sebagai `leave` / `sick`.
2. **Lembur (`overtime_requests`):**
   - Karyawan menginput tanggal, jam mulai, jam selesai, dan deskripsi pekerjaan.
   - Sistem menghitung otomatis total durasi (`duration_hours`).
   - Lembur berstatus `approved` otomatis diakumulasikan ke *payroll* bulan bersangkutan.
3. ***Reimbursement* (`reimbursements`):**
   - Karyawan mengajukan klaim biaya operasional (Transportasi, Dinas Luar, Kesehatan, Perlengkapan Kerja) dengan nominal dan **wajib unggah foto/PDF struk bukti**.
   - Klaim berstatus `approved` otomatis dimasukkan sebagai komponen penambah *payroll*.

### Modul 4: Penggajian (*Payroll*) & Slip Gaji Digital
- **Generate *Payroll* Bulanan Otomatis:** HRD memilih `bulan` dan `tahun`, lalu sistem menghitung rincian gaji seluruh karyawan aktif secara transparan:
  - **Gaji Pokok (`basic_salary`)**
  - **Tunjangan Tetap (`allowance`)**
  - **Upah Lembur (`overtime_pay`)**: `Total Jam Lembur Approved × Tarif Lembur/Jam` (rumus standar: `(Gaji Pokok / 173) × 1.5`, dibulatkan).
  - **Total *Reimbursement* (`reimbursement_total`)**: Jumlah klaim *reimbursement* `approved` pada periode bulan tersebut.
  - **Potongan Keterlambatan & *Alpha* (`attendance_deduction`)**:
    - *Alpha* (hari kerja lewat tanpa presensi/cuti/izin): `(Gaji Pokok / 22) × Jumlah Alpha`
    - Keterlambatan: misal potongan Rp 25.000 per kejadian terlambat (atau konfigurasi tetap yang transparan & konsisten).
  - **Potongan BPJS (`bpjs_deduction`)**: 3% dari Gaji Pokok (1% BPJS Kesehatan + 2% JHT Ketenagakerjaan porsi karyawan).
  - **Gaji Bersih (`net_salary`)**: `(Gaji Pokok + Tunjangan + Upah Lembur + Reimbursement) - (Potongan Kehadiran + Potongan BPJS)`.
- **Siklus Status *Payroll*:** `draft` (HRD bisa meninjau/menghitung ulang) → `paid` (dikunci agar histori finansial aman dan langsung muncul di akun karyawan).
- **Slip Gaji PDF:** Karyawan dan HRD dapat mengunduh Slip Gaji resmi berformat PDF berisi kop perusahaan, identitas karyawan, rincian pendapatan, potongan, dan *Take Home Pay*.

### Modul 5: Evaluasi Kinerja (KPI) Berkala
- Manager menilai anggota divisinya per periode (misal per kuartal / bulan) dengan bobot objektif:
  - **Skor Kedisiplinan (30%):** Dihitung otomatis oleh sistem dari persentase kehadiran tepat waktu pada periode tersebut (skala 0–100).
  - **Kualitas Kerja (30%):** Diisi Manager (skala 0–100).
  - **Tanggung Jawab & Inisiatif (20%):** Diisi Manager (skala 0–100).
  - **Kerja Sama & Komunikasi (20%):** Diisi Manager (skala 0–100).
- **Skor Akhir & Predikat Otomatis:**
  - `≥ 90`: Sangat Baik (*Outstanding*)
  - `75 – 89`: Baik (*Exceeds / Meets Expectations*)
  - `60 – 74`: Cukup (*Needs Improvement*)
  - `< 60`: Perlu Pembinaan (*Unsatisfactory*)
- Dilengkapi kolom catatan evaluasi (*feedback*) dari Manager yang dapat dilihat oleh karyawan dan HRD.

### Modul 6: Dashboard Analitik & Laporan
- **Dashboard HRD:** Kartu KPI ringkas (Total Karyawan Aktif, Hadir Hari Ini, Antrean *Approval* Tahap 2, Kontrak Segera Habis), grafik tren kehadiran 7/30 hari terakhir, distribusi karyawan per departemen, serta daftar aksi cepat.
- **Dashboard Manager:** Ringkasan kehadiran tim hari ini, antrean *approval* Tahap 1 yang perlu segera ditindaklanjuti, dan status penilaian KPI divisi.
- **Dashboard Karyawan:** Widget *Clock-In/Out* dengan jam *live*, kartu sisa cuti tahunan, status pengajuan terakhir, slip gaji terbaru, dan pengumuman kantor.
- **Laporan Ekspor:** Rekap Absensi Bulanan (PDF/CSV) dan Rekap Penggajian Bulanan (PDF/CSV).

---

## 5. Desain Skema Database (12 Tabel ERD)

1. **`users`**
   - `id`, `name`, `email` (unique), `password`, `role` (`hrd`, `manager`, `employee`), `avatar_path` (nullable), `is_active`, `timestamps`.
2. **`departments`**
   - `id`, `code` (unique), `name`, `description` (nullable), `timestamps`.
3. **`positions`**
   - `id`, `department_id` (FK), `title`, `default_basic_salary`, `default_allowance`, `timestamps`.
4. **`employees`**
   - `id`, `user_id` (FK unique), `employee_code` (NIP, unique), `department_id` (FK), `position_id` (FK), `manager_id` (FK nullable → `employees.id`), `phone`, `address`, `employment_status` (`probation`, `contract`, `permanent`), `join_date`, `contract_end_date` (nullable), `basic_salary`, `allowance`, `leave_quota` (default 12), `bank_name`, `bank_account_number`, `timestamps`.
5. **`holidays`**
   - `id`, `date` (unique), `name`, `is_national` (boolean), `timestamps`.
6. **`attendances`**
   - `id`, `employee_id` (FK), `date`, `clock_in` (time nullable), `clock_out` (time nullable), `work_mode` (`wfo`, `wfh`, `field`), `status` (`present`, `late`, `leave`, `sick`, `absent`), `late_minutes` (int default 0), `notes` (nullable), `timestamps`. *(Unique index: `employee_id`, `date`)*
7. **`leave_requests`**
   - `id`, `employee_id` (FK), `type` (`annual`, `sick`, `personal`), `start_date`, `end_date`, `total_days`, `reason`, `attachment_path` (nullable), `status` (`pending_manager`, `pending_hrd`, `approved`, `rejected`), `manager_approved_by` (FK nullable → `users.id`), `manager_approved_at` (nullable), `hrd_approved_by` (FK nullable → `users.id`), `hrd_approved_at` (nullable), `rejection_reason` (nullable), `timestamps`.
8. **`overtime_requests`**
   - `id`, `employee_id` (FK), `date`, `start_time`, `end_time`, `duration_hours` (decimal), `reason`, `status` (`pending_manager`, `pending_hrd`, `approved`, `rejected`), `manager_approved_by`, `manager_approved_at`, `hrd_approved_by`, `hrd_approved_at`, `rejection_reason`, `timestamps`.
9. **`reimbursements`**
   - `id`, `employee_id` (FK), `date`, `category` (`transport`, `meal`, `medical`, `office_supply`, `other`), `amount` (decimal), `description`, `receipt_path`, `status` (`pending_manager`, `pending_hrd`, `approved`, `rejected`), `manager_approved_by`, `manager_approved_at`, `hrd_approved_by`, `hrd_approved_at`, `rejection_reason`, `timestamps`.
10. **`payrolls`**
    - `id`, `employee_id` (FK), `period_month` (tinyint), `period_year` (smallint), `present_days`, `late_count`, `absent_days`, `overtime_hours`, `basic_salary`, `allowance`, `overtime_pay`, `reimbursement_total`, `attendance_deduction`, `bpjs_deduction`, `net_salary`, `status` (`draft`, `paid`), `paid_at` (nullable), `generated_by` (FK → `users.id`), `timestamps`. *(Unique index: `employee_id`, `period_month`, `period_year`)*
11. **`performance_reviews`**
    - `id`, `employee_id` (FK), `reviewer_id` (FK → `users.id`), `period_label` (contoh: `2026-Q4` atau `2026-11`), `discipline_score` (decimal, auto), `quality_score` (int), `responsibility_score` (int), `teamwork_score` (int), `final_score` (decimal), `grade` (`Sangat Baik`, `Baik`, `Cukup`, `Perlu Pembinaan`), `feedback` (text), `timestamps`.
12. **`announcements`**
    - `id`, `created_by` (FK → `users.id`), `title`, `content`, `priority` (`normal`, `important`), `published_at`, `timestamps`.

---

## 6. Prinsip Desain UI/UX (*Anti-Slop* & *Pro-Grade SaaS*)

Agar antarmuka benar-benar terasa seperti aplikasi HRIS profesional dan bukan *template* generik:
1. **Identitas Visual Terkendali:** Palet *crisp neutral* (`Slate` / `Zinc` dengan latar putih bersih & permukaan kartu berbatas halus `border-slate-200`), satu warna primer berwibawa (**Deep Indigo / Slate Blue**), serta warna semantik konsisten (*Emerald* untuk disetujui/hadir, *Amber* untuk menunggu/terlambat, *Rose* untuk ditolak/*alpha*).
2. **Tipografi & Hierarki Data:** Gunakan `Plus Jakarta Sans` untuk judul & UI serta angka *tabular* (`tabular-nums`) untuk jam presensi, nominal Rupiah, dan skor KPI agar kolom tabel sejajar presisi.
3. **Tata Letak Fungsional:** *Sidebar* navigasi tetap (*collapsible* di layar kecil), *topbar* minimal berisi *breadcrumb*, notifikasi ringkas, dan profil pengguna. Hindari dekorasi gradien berlebihan atau kartu KPI yang terlalu ramai.
4. **Pengalaman Pengguna Nyata:** Setiap tabel memiliki pencarian, filter status/periode, *empty state* yang informatif, dialog konfirmasi untuk aksi kritis (penolakan dengan alasan wajib, finalisasi *payroll*), serta *toast notification* yang jelas.

---

## 7. Data *Seeder* Demo yang Realistis

Untuk memudahkan pengujian & demonstrasi saat presentasi:
- **Departemen:** Teknologi Informasi, Keuangan & Operasional, Pemasaran, Sumber Daya Manusia.
- **Akun Demo Siap Pakai:**
  - HRD: `hrd@nusahr.test` (Password: `password`)
  - Manager IT: `manager.it@nusahr.test` (Password: `password`)
  - Manager Operasional: `manager.ops@nusahr.test` (Password: `password`)
  - Karyawan (6 orang lintas divisi, contoh: `budi@nusahr.test`, `siti@nusahr.test`, dst.)
- **Skenario Data Awal:**
  - 2 karyawan dengan masa kontrak/*probation* berakhir dalam 10–25 hari (untuk langsung memicu *alert* kontrak di dashboard HRD).
  - Riwayat presensi 3 minggu terakhir yang realistis (kombinasi tepat waktu, terlambat, WFO/WFH).
  - Contoh pengajuan cuti, lembur, dan *reimbursement* di berbagai status (`pending_manager`, `pending_hrd`, `approved`, `rejected`).
  - 1 periode *payroll* bulan sebelumnya yang sudah `paid` (bisa langsung demo unduh Slip Gaji PDF).

---

## 8. Roadmap Tahapan Pengerjaan

- **Fase 1 — Inisialisasi & Fondasi:** Setup Laravel + Inertia React + Tailwind CSS, konfigurasi MySQL Laragon, sistem autentikasi & *middleware* RBAC (`hrd`, `manager`, `employee`), serta *App Shell* (Sidebar, Topbar, Layout utama).
- **Fase 2 — Database & *Core HR*:** Membuat 12 migrasi, relasi model Eloquent, *seeder* realistis, serta CRUD Departemen, Jabatan, Karyawan (termasuk *alert* kontrak), Hari Libur, dan Pengumuman.
- **Fase 3 — Presensi & Jam Kerja:** Fitur *Clock-In/Out* dengan jam *real-time*, deteksi keterlambatan otomatis, dan halaman rekap kehadiran per role.
- **Fase 4 — ESS & *Multi-Level Approval*:** Implementasi pengajuan & persetujuan 2 tahap untuk Cuti/Izin (termasuk validasi kuota & upload surat), Lembur, dan *Reimbursement* (termasuk upload struk).
- **Fase 5 — *Payroll*, Slip Gaji PDF, & KPI:** Mesin kalkulasi *payroll* otomatis, alur `draft` → `paid`, cetak Slip Gaji PDF (DomPDF), ekspor laporan, serta modul Evaluasi Kinerja (KPI).
- **Fase 6 — Dashboard Analitik, Poles UI/UX, & Pengujian:** Grafik Recharts per role, penyempurnaan responsivitas & *micro-interactions*, serta pengujian *end-to-end* (skenario *Black-Box Testing* untuk laporan RPL).

---

## 9. Kesiapan Dokumentasi Tugas Akhir RPL

Desain ini langsung mendukung seluruh artefak wajib mata kuliah Rekayasa Perangkat Lunak:
1. **Use Case Diagram:** 3 Aktor (`HRD`, `Manager`, `Karyawan`) dengan relasi `<<include>>` dan `<<extend>>` yang jelas.
2. **Activity Diagram:** Alur *Multi-Level Approval* (swimlane Karyawan – Manager – HRD – Sistem) dan alur *Generate Payroll*.
3. **Sequence Diagram:** Proses Pengajuan Cuti (cek kuota → simpan → approval → potong kuota) dan Generate Slip Gaji.
4. **Class Diagram & ERD:** 12 entitas ternormalisasi beserta relasi `1-to-1`, `1-to-Many`, dan *self-referencing* (`employees.manager_id`).
5. **Pengujian *Black-Box*:** Skenario uji fungsional tiap modul termasuk *edge cases* (kuota cuti tidak cukup, duplikasi absen hari yang sama, penolakan tanpa alasan, kunci edit *payroll* yang sudah `paid`).
