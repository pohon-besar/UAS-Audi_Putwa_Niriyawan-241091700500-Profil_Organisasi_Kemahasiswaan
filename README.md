# Website Profil Organisasi Kemahasiswaan (HIMASI)

## Identitas
- **Nama:** Audi Putwa Niriyawan
- **NIM:** 241091700050
- **KELAS:** 05SISE001
- **Nomor absensi:** 3
- **Tema proyek:** Website Profil Organisasi Kemahasiswaan
- **Mata kuliah:** Pemrograman Web 1 (UAS Semester Ganjil 2026/2027, Paket G)

## Deskripsi dan Tujuan
Website ini merupakan profil organisasi kemahasiswaan Himpunan Mahasiswa Sistem Informasi (HIMASI), Universitas Pamulang Kampus Serang. Website menyajikan profil organisasi, visi dan misi, program kerja, struktur kepengurusan, daftar kegiatan, formulir pendaftaran anggota, serta pengelolaan pendaftaran oleh admin.

Tujuan utama website adalah memberikan informasi HIMASI secara terstruktur dan menyediakan simulasi proses penerimaan anggota secara interaktif langsung di browser.

## Fitur Website

### Profil Organisasi
- Menampilkan halaman beranda, profil, visi, misi, dan program kerja.
- Menggunakan navigasi yang dapat berpindah ke setiap bagian halaman.
- Memiliki tampilan responsif untuk komputer maupun perangkat smartphone.

### Struktur Kepengurusan
- Menampilkan daftar Ketua Umum atau Ketua Divisi.
- Menampilkan Wakil Ketua Umum atau Wakil Ketua Divisi.
- Menampilkan nama anggota pada setiap divisi.
- Menyediakan filter untuk menampilkan semua divisi atau divisi tertentu.

### Kegiatan Organisasi
- Memuat beberapa kegiatan melalui AJAX dari file `js/kegiatan.json`.
- Pengguna dapat mencari kegiatan berdasarkan judul atau kategori.
- Setiap kartu memiliki tombol untuk melihat atau menyembunyikan detail kegiatan.
- Pencarian dapat menampilkan jumlah kegiatan yang cocok secara otomatis.

### Pendaftaran Anggota
- Pengguna dapat mengisi nama, email, nomor telepon, divisi yang diminati, dan alasan bergabung.
- Data wajib divalidasi sebelum disimpan.
- Pendaftar baru memiliki status **Menunggu**.
- Data pendaftar disimpan di `localStorage` browser.

### Login dan Pengelolaan Admin
Admin dapat login melalui panel yang berada di bagian atas navbar/header.

**Data login demo:**
- **Username:** `admin`
- **Password:** `himasi2026`

Setelah login, admin dapat:
- Menyetujui pendaftaran dengan tombol **Terima**.
- Menolak pendaftaran dengan tombol **Tolak**.
- Menghapus data pendaftar.
- Menyimpan keputusan admin agar tidak hilang saat halaman dimuat ulang.

Ketika pendaftar diterima, nama peserta akan langsung ditambahkan ke daftar anggota pada divisi yang dipilih pada formulir pendaftaran. Status login admin disimpan melalui `sessionStorage`, sehingga hanya berlaku selama sesi browser/tab yang bersangkutan.

> Sistem login ini dibuat untuk kebutuhan simulasi website statis. Untuk penggunaan produksi, autentikasi dan pengelolaan data seharusnya memakai backend serta database yang aman.

## Penjelasan File dan Kode

### `index.html`
Berisi struktur utama halaman menggunakan HTML semantik. File ini memuat:
- Header dan navbar.
- Panel login admin.
- Bagian profil organisasi.
- Struktur kepengurusan.
- Daftar kegiatan.
- Formulir pendaftaran.
- Tabel daftar pendaftar.
- Footer dan bagian kontak.

### `css/style.css`
Mengatur seluruh tampilan website, termasuk warna, ukuran huruf, tata letak, kartu, tabel, status pendaftar, navbar, serta tampilan responsif pada layar kecil.

### `js/script.js`
Berisi JavaScript utama untuk:
- Menyimpan data struktur kepengurusan.
- Membuat kartu ketua, wakil ketua, dan anggota divisi.
- Memvalidasi formulir pendaftaran.
- Menyimpan dan memuat pendaftar melalui `localStorage`.
- Menampilkan status Menunggu, Diterima, atau Ditolak.
- Melakukan login dan logout admin.
- Memindahkan peserta yang diterima ke daftar anggota divisi.
- Menangani event klik untuk menerima, menolak, dan menghapus pendaftar.

### `js/jquery-app.js`
Berisi penggunaan jQuery untuk:
- Menu responsif.
- Efek hover dan animasi.
- Penghitungan sisa karakter alasan pendaftaran.
- Pemuatan data kegiatan dari JSON menggunakan AJAX (`$.get`).
- Pencarian kegiatan berdasarkan judul dan kategori.
- Tombol lihat detail dan sembunyikan kartu kegiatan.

### `js/kegiatan.json`
Berisi data kegiatan dalam format JSON. Setiap kegiatan memiliki judul, kategori, tanggal, lokasi, dan deskripsi.

### `assets/logo.svg`
Berisi logo HIMASI berbentuk SVG dengan gradasi biru, aksen emas, simbol organisasi, dan tulisan HIMASI. Karena menggunakan format SVG, logo tetap jelas pada berbagai ukuran layar.

## Teknologi
- HTML5
- CSS3
- JavaScript
- jQuery 3.7.1 melalui CDN
- AJAX dan JSON
- `localStorage` dan `sessionStorage`

## Struktur Folder
```
himasi-web/
├── index.html
├── README.md
├── css/style.css
├── js/
│   ├── script.js
│   ├── jquery-app.js
│   └── kegiatan.json
└── assets/
    └── logo.svg
```

## Cara Menjalankan
AJAX tidak berjalan dengan benar jika `index.html` dibuka langsung melalui `file://`. Gunakan server lokal agar data kegiatan dapat dimuat:

1. Buka folder di VS Code lalu jalankan ekstensi **Live Server**, atau
2. Jalankan `python -m http.server 8000` di folder proyek, lalu buka `http://localhost:8000`.

## Tautan
- Website: https://pohon-besar.github.io/UAS-Audi_Putwa_Niriyawan-241091700500-Profil_Organisasi_Kemahasiswaan/
- Video tutorial: https://youtu.be/x5bUZ3CKxS8
