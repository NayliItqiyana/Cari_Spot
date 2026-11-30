# Cari Spot

Aplikasi berbasis web untuk membantu pengguna menemukan tempat yang nyaman untuk belajar, bekerja, atau berkumpul dengan melihat informasi kondisi tempat secara langsung.

## Identitas Kelompok

**Kelompok 12**

| No. | Nama Anggota | NPM |
|---|---|---|
| 1 | Zahra Febi Maharani | 250810701100006 |
| 2 | Nayli Itqiyana | 250810701100025 |
| 3 | Raisa Fahira | 250810701100093 |

---

## 1. Deskripsi Project

Cari Spot merupakan aplikasi berbasis web yang membantu pengguna menemukan tempat yang nyaman untuk belajar, bekerja, maupun berkumpul.

Aplikasi ini memberikan informasi mengenai kondisi terkini suatu tempat, seperti warung kopi (warkop) dan kafe. Informasi yang ditampilkan meliputi tingkat keramaian, ketersediaan colokan, dan kondisi jaringan Wi-Fi.

Melalui Cari Spot, pengguna dapat mengetahui kondisi suatu tempat sebelum memutuskan untuk berkunjung.

## 2. Latar Belakang

Banyak orang memilih warkop atau kafe sebagai tempat untuk belajar, mengerjakan tugas, maupun bekerja. Namun, pengguna sering kesulitan mengetahui kondisi tempat sebelum datang.

Pengguna bisa saja datang ke suatu tempat dan ternyata tempat tersebut sedang ramai, tidak memiliki colokan yang tersedia, atau jaringan Wi-Fi kurang baik.

Oleh karena itu, Cari Spot dikembangkan untuk membantu pengguna mendapatkan informasi kondisi tempat berdasarkan laporan dari pengunjung yang sedang berada di lokasi tersebut.

## 3. Fitur Utama

### A. Registrasi dan Login
Pengguna dapat membuat akun dan masuk ke aplikasi menggunakan akun yang telah terdaftar.

### B. Check-in dan Check-out
Pengguna dapat melakukan check-in ketika berada di suatu tempat dan check-out ketika selesai berkunjung.

### C. Laporan Kondisi Tempat
Pengguna yang sedang check-in dapat memberikan laporan mengenai:
- Tingkat keramaian tempat.
- Ketersediaan colokan.
- Kondisi atau kecepatan Wi-Fi.

### D. Informasi Kondisi Terkini
Pengguna dapat melihat informasi kondisi tempat berdasarkan laporan yang diberikan oleh pengunjung.

### E. Masa Berlaku Laporan
Laporan kondisi berlaku selama 30 menit agar informasi yang ditampilkan tetap sesuai dengan kondisi terbaru.

### F. Validasi Laporan
Informasi kondisi tempat hanya ditampilkan apabila terdapat minimal dua pengguna berbeda yang memberikan laporan.

## 4. Keunggulan Aplikasi

Cari Spot berfokus pada informasi kondisi tempat secara langsung (real-time).

Berbeda dengan Google Maps yang lebih banyak menampilkan informasi umum dan ulasan tempat, Cari Spot berfokus pada kondisi terkini, seperti:
- Tingkat keramaian.
- Ketersediaan colokan.
- Kondisi Wi-Fi.

Laporan hanya dapat diberikan oleh pengguna yang sedang melakukan check-in. Selain itu, laporan memiliki masa berlaku 30 menit dan membutuhkan minimal dua pelapor berbeda agar informasi kondisi dapat ditampilkan.

## 5. Teknologi yang Digunakan

| Bagian | Teknologi |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | Oracle Database XE 21c |
| Database Driver | node-oracledb |
| API | REST API |
| Pengujian API | Postman / Thunder Client |
| Pengelolaan Database | DBeaver |
| Version Control | Git dan GitHub |

## 6. Struktur Folder Project

```text
Cari_Spot/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── database/
│
├── docs/
│   ├── API_TESTING.md
│   ├── Architecture.png
│   ├── ERD.png
│   └── Screenshoot/
│       ├── api_login.jpeg
│       ├── api_checkin.jpeg
│       └── api_report.jpeg
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── index.html
│   └── package.json
│
└── README.md
```

## 7. Database

Project Cari Spot menggunakan Oracle Database XE 21c sebagai sistem manajemen basis data.

Database digunakan untuk menyimpan dan mengelola informasi, seperti:
- Data pengguna.
- Data kategori tempat.
- Data tempat.
- Data check-in pengguna.
- Data laporan kondisi tempat.
- Data poin pengguna.
- Data aktivitas sistem.
- Data pengaturan aplikasi.

### Implementasi Database

Beberapa fitur database yang digunakan dalam project ini:

- **Table:** Menyimpan data utama aplikasi.
- **Primary Key dan Foreign Key:** Mengatur identitas dan hubungan antar tabel.
- **Constraint:** Menjaga agar data yang dimasukkan sesuai aturan.
- **Index:** Membantu proses pencarian data.
- **Trigger:** Menjalankan proses otomatis ketika terjadi perubahan data.
- **Stored Procedure:** Menjalankan proses tertentu pada database.
- **View:** Menampilkan data berdasarkan query yang telah dibuat.
- **Transaction:** Mengelola proses penyimpanan dan perubahan data.

## 8. Arsitektur Sistem

Secara umum, sistem Cari Spot terdiri dari tiga bagian utama:

1. **Frontend:** Bagian aplikasi yang digunakan langsung oleh pengguna.
2. **Backend:** Mengelola permintaan dari frontend dan memproses data melalui REST API.
3. **Database:** Menyimpan dan mengelola seluruh data aplikasi menggunakan Oracle Database XE 21c.

Frontend berkomunikasi dengan backend melalui REST API. Selanjutnya, backend menghubungkan aplikasi dengan database menggunakan node-oracledb dalam Thin Mode.

## 9. Diagram dan Dokumentasi

Dokumentasi project Cari Spot tersedia di dalam folder `docs`.

### A. Entity Relationship Diagram (ERD)

ERD menggambarkan tabel-tabel database beserta hubungan antar tabel dalam aplikasi Cari Spot.

![ERD Cari Spot](docs/ERD.png)

### B. Diagram Arsitektur

Diagram arsitektur menggambarkan hubungan antara pengguna, frontend, backend, dan database.

![Architecture Cari Spot](docs/Architecture.png)

### C. Pengujian API

Pengujian API dilakukan menggunakan Postman atau Thunder Client untuk memastikan setiap endpoint dapat berjalan sesuai fungsinya.

Dokumentasi pengujian API dapat dilihat pada file [API_TESTING.md](docs/API_TESTING.md).

Berikut beberapa hasil pengujian API:

**1. Pengujian Login**

![API Login](docs/Screenshoot/api_login.jpeg)

**2. Pengujian Check-in**

![API Check-in](docs/Screenshoot/api_checkin.jpeg)

**3. Pengujian Laporan Kondisi**

![API Report](docs/Screenshoot/api_report.jpeg)

## 10. Prasyarat Instalasi

Sebelum menjalankan aplikasi, pastikan perangkat sudah memiliki:
- Node.js.
- npm.
- Oracle Database XE 21c.
- Git.

## 11. Cara Instalasi dan Menjalankan Aplikasi

### A. Clone Repository

```bash
git clone https://github.com/NayliItqiyana/Cari_Spot.git
```

Masuk ke folder project:

```bash
cd Cari_Spot
```

### B. Menjalankan Backend

Masuk ke folder backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Buat file `.env` dengan mengacu pada `.env.example`, kemudian sesuaikan konfigurasi database pada komputer masing-masing.

Jalankan backend:

```bash
npm run dev
```

Backend akan berjalan pada alamat lokal:

```text
http://localhost:3000
```

### C. Menjalankan Frontend

Buka terminal baru dari folder utama project, kemudian masuk ke folder frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Jalankan frontend:

```bash
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite pada terminal. Biasanya:

```text
http://localhost:5173
```

**Catatan:** Backend dan frontend harus dijalankan secara bersamaan. Pastikan Oracle Database XE 21c juga sudah aktif agar aplikasi dapat terhubung ke database.

## 12. Environment Variables

Backend menggunakan environment variables untuk menyimpan konfigurasi aplikasi, termasuk pengaturan koneksi database dan kebutuhan autentikasi.

Buat file `.env` di dalam folder `backend` dengan mengikuti format pada `.env.example`.

File `.env` berisi konfigurasi pribadi dan tidak boleh diunggah ke repository GitHub.

## 13. Pengujian Aplikasi

Pengujian dilakukan untuk memastikan setiap fitur dapat berjalan sesuai kebutuhan.

Beberapa proses yang diuji meliputi:
- Registrasi dan login pengguna.
- Check-in dan check-out.
- Pengiriman laporan kondisi tempat.
- Validasi pengguna yang sedang check-in.
- Masa berlaku laporan kondisi.
- Perhitungan poin pengguna.
- Proses transaksi database.

Pengujian API dilakukan menggunakan Postman atau Thunder Client. Dokumentasi dan hasil pengujian tersedia pada folder `docs`.

## 14. Tantangan dan Pembelajaran

Dalam proses pengembangan Cari Spot, terdapat beberapa hal yang dipelajari, antara lain:
- Menghubungkan frontend dengan backend.
- Membuat REST API menggunakan Node.js dan Express.js.
- Menghubungkan backend dengan Oracle Database.
- Mengelola data menggunakan SQL.
- Mengimplementasikan trigger, stored procedure, dan view.
- Melakukan pengujian API dan transaksi database.
- Mengelola project menggunakan Git dan GitHub.


## 15. Penggunaan AI

Dalam proses pengerjaan project Cari Spot, kami menggunakan **ChatGPT** sebagai alat bantu untuk:
- Membantu memahami konsep dan kode program.
- Membantu mencari penyebab dan solusi ketika terjadi error.
- Memberikan saran dalam proses pengembangan aplikasi.
- Membantu menyusun dan merapikan dokumentasi project.

Penggunaan ChatGPT hanya sebagai alat bantu. Setiap hasil yang diberikan tetap diperiksa, dipahami, dan disesuaikan kembali dengan kebutuhan project.


## 16. Live Demo

Saat ini aplikasi masih dijalankan secara lokal untuk keperluan pengembangan dan pengujian.

**Live Demo:** Belum tersedia.

---

**Cari Spot - Menemukan tempat nyaman untuk belajar, bekerja, dan berkumpul.**
