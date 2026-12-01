password admin : adminjurnal
passowrd siswa:
| Nama | Kode |
| --- | --- |
| Budi Santoso | PKL-A1N1 |
| Siti Aulia | PKL-B2K7 |
| Rizky Pratama | PKL-C3M4 |
| Dewi Lestari | PKL-D4P9 |
| Alvira Kasih Ramadhani | PKL-HAK6 |

# Jurnal PKL

Aplikasi web untuk menulis jurnal harian Praktik Kerja Lapangan (PKL). Murid masuk dengan kode siswa, mengisi jurnal setiap hari, dan melihat status serta catatan revisi. Guru pembimbing (admin) menilai jurnal, meminta revisi, dan mengelola data siswa.

Dibuat untuk Studi Kasus Paket 3: Jurnal PKL.

## 1. Nama aplikasi dan alamat

| Keterangan | Isi |
|---|---|
| Nama aplikasi | Jurnal PKL |
| Alamat Vercel | ISI: https://jurnalpkl-alvira.vercel.app/ |
| Repositori GitHub | ISI: https://github.com/elpyraramadhani-web/jurnalpkl-alvira |
| Teknologi | Next.js (App Router), React, TypeScript, Tailwind CSS, Supabase (PostgreSQL), Vercel |

## 2. Cara menjalankan di laptop

Prasyarat: Node.js, Git, dan akun Supabase milik sendiri.

1. Unduh repositori, lalu pasang paket:

   ```bash
   git clone <alamat-repositori>
   cd jurnalpkl
   npm install
   ```

2. Buat proyek Supabase baru, lalu jalankan isi `database.sql` di **SQL Editor** untuk membuat tabel `siswa` dan `jurnal`, mengaktifkan RLS, dan mengisi data contoh.

3. Buat berkas `.env.local` di folder utama (sejajar dengan `package.json`) dengan empat variabel berikut. Isi nilainya sendiri. Berkas ini tidak ikut ke GitHub.

   | Nama variabel | Fungsi |
   |---|---|
   | `SUPABASE_URL` | Alamat proyek Supabase |
   | `SUPABASE_SECRET_KEY` | Kunci rahasia Supabase (hanya dipakai di server) |
   | `ADMIN_PASSWORD` | di server passwordnya: adminjurnalpkl di vercel passwordnya: adminjurnal |
   | `SESSION_SECRET` | Teks acak panjang untuk menandatangani cookie login |

   `SESSION_SECRET` dibuat dengan perintah:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

4. Jalankan aplikasi, lalu buka `http://localhost:3000`:

   ```bash
   npm run dev
   ```

5. Periksa kualitas kode sebelum dikumpulkan:

   ```bash
   npm run lint
   npm run build
   ```

Variabel yang sama harus diisi di Vercel (Settings, Environment Variables) dengan nilai khusus situs tayang. `ADMIN_PASSWORD` dan `SESSION_SECRET` di situs tayang sebaiknya berbeda dari yang di laptop.

## 3. Daftar halaman dan fungsinya

| Alamat | Untuk siapa | Fungsi |
|---|---|---|
| `/` | Semua | Beranda dengan tautan masuk sebagai murid atau pembimbing |
| `/masuk` | Murid | Masuk dengan kode siswa |
| `/dasbor` | Murid | Sapaan, ringkasan jam dan status, penanda 7 hari terakhir, jurnal yang perlu diperbaiki, dan jurnal terbaru |
| `/jurnal` | Murid | Daftar jurnal milik sendiri, total jam, status, dan catatan revisi |
| `/jurnal/baru` | Murid | Formulir jurnal baru |
| `/jurnal/[id]/ubah` | Murid pemilik | Mengubah jurnal yang belum disetujui. Jurnal yang sudah disetujui terkunci, jurnal milik orang lain tampil 404 |
| `/profil` | Murid | Nama, kelas, tempat PKL, pembimbing, dan ringkasan jam |
| `/login` | Admin | Masuk dengan kata sandi |
| `/admin` | Admin | Rekap per siswa, daftar seluruh jurnal dengan saringan lewat URL, serta tombol Setujui dan Revisi |
| `/admin/siswa` | Admin | Menambah siswa (kode dibuat otomatis) dan menghapus siswa |

Tombol **Keluar** ada di halaman murid dan halaman admin. Setelah keluar, halaman tersebut tidak dapat dibuka lagi tanpa masuk.

## 4. Aturan bisnis dan lapisan penerapannya

Semua aturan diperiksa di server. Aturan yang berkaitan dengan bentuk data dijaga juga oleh database, sehingga tetap berlaku walaupun server dilewati.

| Aturan | Server | Database |
|---|---|---|
| Tanggal tidak boleh di masa depan dan paling jauh 7 hari ke belakang | Ya | Tidak |
| Satu jurnal per hari untuk setiap siswa | Pesan galat yang ramah | Ya (kolom unik `siswa_id` dan `tanggal`) |
| Kegiatan 30 sampai 500 huruf | Ya | Ya (`check`) |
| Kompetensi 3 sampai 60 huruf | Ya | Ya (`check`) |
| Durasi 1 sampai 10 jam (bilangan bulat) | Ya | Ya (`check`) |
| Status hanya diajukan, disetujui, atau revisi | Ya | Ya (`check`) |
| Catatan revisi minimal 5 huruf | Ya (5 sampai 300 huruf) | Ya (`check`) |
| Nama siswa 3 sampai 40 huruf | Ya | Ya (`check`) |
| Kode siswa unik, 6 sampai 12 karakter | Dibuat acak oleh server | Ya (unik dan `check`) |
| Murid hanya dapat melihat dan mengubah jurnal miliknya | Ya (identitas dari cookie, syarat `siswa_id` ikut di perintah) | Tidak |
| Jurnal yang sudah disetujui terkunci | Ya (syarat status ikut di perintah ubah) | Tidak |
| Setelah diubah, jurnal kembali Diajukan dan catatan dihapus | Ya | Tidak |
| Siswa yang sudah punya jurnal tidak dapat dihapus | Pesan galat yang ramah | Ya (foreign key) |

Pesan galat ditampilkan per kolom dan isian tidak hilang saat terjadi galat.

## 5. Keamanan

**Kunci yang dipakai.** Aplikasi hanya memakai kunci rahasia Supabase, dan hanya di server (`lib/supabase-admin.ts` diberi `import "server-only"`, sehingga build gagal bila tidak sengaja diimpor dari komponen klien). Kunci publik (publishable) tidak dipakai di kode.

| Kunci | Dipakai di | Boleh tampil di browser |
|---|---|---|
| Kunci publik (publishable) | Tidak dipakai | Boleh, tetapi tidak punya akses ke tabel apa pun |
| Kunci rahasia (secret) | Server | Tidak |

**Yang ditutup RLS.** Row Level Security aktif pada tabel `siswa` dan `jurnal` tanpa kebijakan apa pun, dan izin untuk peran `anon` dan `authenticated` dicabut. Akibatnya kunci publik tidak dapat membaca, menambah, mengubah, atau menghapus data. Hanya kunci rahasia (peran `service_role`) yang punya akses.

**Login dan sesi.**
- Cookie sesi ditandatangani HMAC SHA-256 dengan `SESSION_SECRET`, berlaku 8 jam, dan bertanda `HttpOnly` dan `SameSite=Lax` (`Secure` di situs tayang).
- Perbandingan tanda tangan dan kata sandi memakai pembanding waktu tetap.
- Token murid tidak berlaku untuk admin, dan sebaliknya.
- Identitas murid selalu diambil dari cookie bertanda tangan, tidak pernah dari formulir atau URL.

**Perlindungan halaman admin dua lapis.** `proxy.ts` mengalihkan pengunjung yang belum masuk ke `/login`, dan `pastikanAdmin()` memeriksa lagi di dalam halaman dan di setiap Server Action admin, karena Server Action dapat dipanggil langsung tanpa melewati halaman.

**Kerahasiaan data.** Kode siswa hanya tampil di halaman admin `/admin/siswa`, tidak pernah di halaman publik atau halaman murid. Kunci rahasia, kata sandi admin, dan `SESSION_SECRET` tidak ada di GitHub (`.env*` diabaikan oleh `.gitignore`).

## 6. Masalah yang ditemui

**Gejala.** Setelah menekan Simpan pada formulir jurnal, halaman menampilkan 404 ("Halaman tidak ditemukan"). Pada halaman ubah jurnal, penyimpanan menghasilkan galat 500 dengan pesan `TypeError: Invalid URL` di terminal.

**Penyebab.** Alamat tujuan pada `redirect(...)` di `app/jurnal/actions.ts` tertulis `"jurnal?info=..."`, tanpa tanda `/` di depan. Alamat tanpa `/` dibaca relatif terhadap halaman yang sedang dibuka. Dari `/jurnal/baru` alamat itu menjadi `/jurnal/jurnal?info=...` yang tidak ada (404), dan dari `/jurnal/4/ubah` alamat itu tidak dapat diolah (500).

**Perbaikan.** Alamat diubah menjadi `"/jurnal?info=" + encodeURIComponent(...)`, dan semua `redirect` lain diperiksa agar alamat internalnya selalu diawali `/`. Setelah itu murid dialihkan ke Jurnal Saya dengan pesan sukses.

## 7. Bagian yang belum selesai

Daftar ini disesuaikan dengan keadaan terakhir sebelum pengumpulan.

- ISI: pengujian akhir (isian salah, ubah alamat URL, akses admin tanpa login, memanggil API Supabase dengan kunci publik) belum dicatat hasilnya.
- ISI: deploy ke Vercel dan pengisian alamat pada bagian 1.
- Menampilkan kode siswa yang baru dibuat dengan tombol salin, dan fitur membuat kode baru bagi siswa yang lupa atau kodenya bocor, belum dibuat. Saat ini kode dilihat admin di tabel `/admin/siswa`.
- Pembatasan percobaan login admin (misalnya terkunci 1 menit setelah 5 kali salah) belum dibuat.
- Belum ada pengujian otomatis. Pengujian dilakukan secara manual.