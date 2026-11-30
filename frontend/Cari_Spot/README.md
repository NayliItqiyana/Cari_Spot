# CariSpot: Frontend

Antarmuka web CariSpot, aplikasi untuk mengetahui kondisi tempat nongkrong dan mengerjakan tugas di sekitar kampus (warkop, kafe) secara real-time: ramai atau sepi, ketersediaan colokan, dan kecepatan wifi, berdasarkan laporan pengunjung yang sedang berada di lokasi.

Folder ini berisi bagian frontend (React + Vite). Backend dan database ada di folder backend dan database.

Tangkapan Layar

Ganti dengan screenshot asli, simpan di docs/screenshots/.

Halaman	Gambar
Login	![Login](../docs/screenshots/login.png)
Daftar tempat dan status	![Daftar tempat](../docs/screenshots/places.png)
Lapor kondisi	![Lapor](../docs/screenshots/report.png)
Fitur Frontend
Registrasi dan login pengguna
Check-in dan check-out di tempat
Form lapor kondisi (ramai, colokan, wifi) untuk pengunjung yang sedang check-in
Tampilan status tempat terkini (laporan segar ≤ 30 menit, minimal 2 pelapor berbeda) dengan filter "sepi dan ada colokan"
Poin reputasi dan riwayat poin
Penanganan error di antarmuka (pesan jelas saat login gagal, lapor ditolak, dan sebagainya)
Tech Stack
React
Vite
JavaScript (fetch API untuk memanggil backend)

Alasan: React memudahkan membangun antarmuka berbasis komponen, dan Vite ringan serta cepat untuk pengembangan lokal. Antarmuka ini benar-benar memanggil backend Express yang terhubung ke Oracle XE, sehingga memenuhi syarat fullstack.

Prasyarat
Node.js versi LTS (v20 atau lebih baru)
Backend CariSpot sudah berjalan (lihat README di folder backend)
Instalasi dan Menjalankan
bash
# dari root repo
cd frontend
npm install

Buat file .env di folder frontend berdasarkan .env.example:

bash
copy .env.example .env      # Windows
# cp .env.example .env      # macOS / Linux

Isi .env.example (sesuaikan nama variabel dengan kode):

VITE_API_URL=http://localhost:3000

Jalankan mode pengembangan:

bash
npm run dev

Buka http://localhost:5173.

Jangan commit file .env. Pastikan .env ada di .gitignore.

Skrip yang Tersedia
Perintah	Fungsi
npm run dev	Menjalankan server pengembangan
npm run build	Membuat build produksi di folder dist
npm run preview	Melihat hasil build secara lokal
Struktur Folder

Sesuaikan dengan struktur aslimu.

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/      # pemanggilan API ke backend
│   └── main.jsx
├── index.html
├── package.json
└── .env.example
Alur Penggunaan
Daftar akun baru, lalu login.
Pilih tempat dan lakukan check-in.
Kirim laporan kondisi (ramai, colokan, wifi). Laporan hanya bisa dikirim saat check-in aktif dan dibatasi satu laporan per 15 menit.
Lihat status tempat terkini dan poin reputasi.
Check-out saat selesai.
Masalah Umum
Gejala	Penyebab dan solusi
Failed to fetch	Backend belum jalan, port salah, atau CORS. Cek VITE_API_URL dan pastikan backend aktif.
Perubahan .env tidak terbaca	Restart npm run dev.
Login gagal	Pastikan akun sudah didaftarkan di database lokal sendiri.
Penggunaan AI

AI chatbot (Claude versi chat) dipakai untuk bertanya konsep, memahami pesan error, dan meminta contoh kode. Semua kode disalin dan ditempel sendiri oleh anggota. Tidak ada AI agent atau IDE agent yang dipakai. Tidak ada kredensial (.env, password, token) yang dikirim ke chatbot.


