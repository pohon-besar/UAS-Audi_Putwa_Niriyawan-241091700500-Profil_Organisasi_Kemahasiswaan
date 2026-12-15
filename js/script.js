/* Bagian JavaScript murni: variabel, array, perulangan, fungsi, DOM, event, validasi */
"use strict";

const KUNCI = "himasi_pendaftar";
const KUNCI_ANGGOTA_DITERIMA = "himasi_anggota_diterima";
const KUNCI_ADMIN = "himasi_admin";

// Data struktur kepengurusan disimpan berdasarkan divisi
const strukturPengurus = [
  {
    divisi: "Inti",
    ketua: "Ahmad Fauzi",
    jabatanKetua: "Ketua Umum",
    wakil: "Siti Nurhaliza",
    jabatanWakil: "Wakil Ketua Umum",
    anggota: [
      { nama: "Rina Maharani", jabatan: "Sekretaris" },
      { nama: "Aditya Nugraha", jabatan: "Bendahara" },
    ],
  },
  {
    divisi: "Akademik",
    ketua: "Dimas Prasetyo",
    jabatanKetua: "Ketua Divisi Akademik",
    wakil: "Putri Amelia",
    jabatanWakil: "Wakil Ketua Divisi Akademik",
    anggota: [
      { nama: "Fajar Hidayat", jabatan: "Anggota" },
      { nama: "Lestari Wulandari", jabatan: "Anggota" },
    ],
  },
  {
    divisi: "Humas",
    ketua: "Bagas Saputra",
    jabatanKetua: "Ketua Divisi Humas",
    wakil: "Salsabila Nuraini",
    jabatanWakil: "Wakil Ketua Divisi Humas",
    anggota: [
      { nama: "Alif Rahman", jabatan: "Anggota" },
      { nama: "Citra Dewi", jabatan: "Anggota" },
    ],
  },
  {
    divisi: "Acara",
    ketua: "Nadia Safitri",
    jabatanKetua: "Ketua Divisi Acara",
    wakil: "Rizky Ramadhan",
    jabatanWakil: "Wakil Ketua Divisi Acara",
    anggota: [
      { nama: "Dwi Lestari", jabatan: "Anggota" },
      { nama: "Maya Putri", jabatan: "Anggota" },
    ],
  },
];

let pendaftar = muatData();

// Mengecek apakah sesi browser sedang login sebagai admin.
function isAdmin() {
  return sessionStorage.getItem(KUNCI_ADMIN) === "true";
}

// Memulihkan anggota yang sudah diterima ke dalam daftar struktur divisi saat halaman dibuka.
function muatAnggotaDiterima() {
  try {
    const anggotaDiterima =
      JSON.parse(localStorage.getItem(KUNCI_ANGGOTA_DITERIMA)) || [];
    anggotaDiterima.forEach(function (anggota) {
      const peserta = pendaftar.find(function (item) {
        return (
          item.status === "diterima" &&
          item.nama === anggota.nama &&
          item.divisi === anggota.divisi
        );
      });
      if (!peserta) return;
      const divisi = strukturPengurus.find(function (item) {
        return item.divisi === anggota.divisi;
      });
      if (!divisi) return;
      const sudahAda = divisi.anggota.some(function (item) {
        return item.nama === anggota.nama;
      });
      if (!sudahAda)
        divisi.anggota.push({ nama: anggota.nama, jabatan: "Anggota" });
    });
  } catch (e) {
    return;
  }
}

// Menyimpan daftar anggota yang diterima beserta divisinya ke localStorage.
function simpanAnggotaDiterima() {
  try {
    const daftar = [];
    strukturPengurus.forEach(function (divisi) {
      divisi.anggota.forEach(function (anggota) {
        const diterima = pendaftar.find(function (peserta) {
          return (
            peserta.status === "diterima" &&
            peserta.nama === anggota.nama &&
            peserta.divisi === divisi.divisi
          );
        });
        if (diterima)
          daftar.push({ nama: anggota.nama, divisi: divisi.divisi });
      });
    });
    localStorage.setItem(KUNCI_ANGGOTA_DITERIMA, JSON.stringify(daftar));
  } catch (e) {
    return;
  }
}

// Menambahkan peserta yang diterima ke dalam array anggota pada divisi pilihan.
function tambahAnggotaKeDivisi(peserta) {
  const divisi = strukturPengurus.find(function (item) {
    return item.divisi === peserta.divisi;
  });
  if (!divisi) return;

  const sudahAda = divisi.anggota.some(function (anggota) {
    return anggota.nama === peserta.nama;
  });
  if (!sudahAda)
    divisi.anggota.push({ nama: peserta.nama, jabatan: "Anggota" });
  simpanAnggotaDiterima();
  tampilkanPengurus(document.getElementById("filterDivisi").value);
}

// Menghapus peserta yang diterima dari daftar anggota divisi dan menyimpan perubahan.
function hapusAnggotaDiterima(peserta) {
  const divisi = strukturPengurus.find(function (item) {
    return item.divisi === peserta.divisi;
  });
  if (!divisi) return;
  divisi.anggota = divisi.anggota.filter(function (anggota) {
    return anggota.nama !== peserta.nama;
  });
  simpanAnggotaDiterima();
  tampilkanPengurus(document.getElementById("filterDivisi").value);
}

// Menampilkan atau menyembunyikan elemen login berdasarkan status admin.
function tampilStatusAdmin() {
  const masuk = isAdmin();
  document.getElementById("statusAdmin").textContent = masuk
    ? "Masuk sebagai admin"
    : "Belum masuk sebagai admin";
  document.getElementById("adminUsername").hidden = masuk;
  document.getElementById("adminPassword").hidden = masuk;
  document.getElementById("btnAdmin").hidden = masuk;
  document.getElementById("btnLogoutAdmin").hidden = !masuk;
}

// Membaca daftar pendaftar dari localStorage dan memberi status menunggu untuk data lama.
function muatData() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI)) || [];
    return data.map(function (p) {
      if (!p.status) p.status = "menunggu";
      return p;
    });
  } catch (e) {
    return [];
  }
}

// Menyimpan seluruh data pendaftar ke localStorage agar tidak hilang saat halaman direfresh.
function simpanData() {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(pendaftar));
  } catch (e) {
    /* abaikan */
  }
}

// ===== Struktur kepengurusan =====
// Membuat kartu ketua, wakil ketua, dan daftar anggota berdasarkan filter divisi.
function tampilkanPengurus(filter) {
  const wadah = document.getElementById("daftarPengurus");
  wadah.innerHTML = "";
  let jumlah = 0;

  for (let i = 0; i < strukturPengurus.length; i++) {
    const divisi = strukturPengurus[i];
    if (filter !== "semua" && divisi.divisi !== filter) {
      continue;
    }
    const kartu = document.createElement("article");
    kartu.className = "card struktur-card";

    const judul = document.createElement("h3");
    judul.textContent =
      divisi.divisi === "Inti" ? "Pengurus Inti" : "Divisi " + divisi.divisi;

    const pimpinan = document.createElement("div");
    pimpinan.className = "pimpinan-divisi";

    const ketua = document.createElement("div");
    ketua.className = "pimpinan-item";
    const labelKetua = document.createElement("span");
    labelKetua.className = "tag";
    labelKetua.textContent = divisi.jabatanKetua;
    const namaKetua = document.createElement("strong");
    namaKetua.textContent = divisi.ketua;
    ketua.append(labelKetua, namaKetua);

    const wakil = document.createElement("div");
    wakil.className = "pimpinan-item";
    const labelWakil = document.createElement("span");
    labelWakil.className = "tag";
    labelWakil.textContent = divisi.jabatanWakil;
    const namaWakil = document.createElement("strong");
    namaWakil.textContent = divisi.wakil;
    wakil.append(labelWakil, namaWakil);

    pimpinan.append(ketua, wakil);

    const subJudul = document.createElement("p");
    subJudul.className = "meta";
    subJudul.textContent = "Daftar anggota";

    const daftar = document.createElement("ul");
    daftar.className = "daftar-anggota";
    divisi.anggota.forEach(function (anggota) {
      const item = document.createElement("li");
      const nama = document.createElement("strong");
      nama.textContent = anggota.nama;
      const jabatan = document.createElement("span");
      jabatan.textContent = anggota.jabatan;
      item.append(nama, jabatan);
      daftar.appendChild(item);
    });

    kartu.append(judul, pimpinan, subJudul, daftar);
    wadah.appendChild(kartu);
    jumlah += 2 + divisi.anggota.length;
  }
  document.getElementById("jumlahPengurus").textContent =
    jumlah + " pengurus dan anggota ditampilkan";
}

// ===== Validasi =====
const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const polaTelepon = /^(\+62|62|0)8\d{8,11}$/;

// Memeriksa seluruh data formulir dan menghasilkan pesan galat untuk data yang tidak valid.
function validasi(data) {
  const galat = {};
  if (data.nama === "") galat.nama = "Nama lengkap wajib diisi.";
  else if (data.nama.length < 3) galat.nama = "Nama minimal 3 karakter.";

  if (data.email === "") galat.email = "Email wajib diisi.";
  else if (!polaEmail.test(data.email))
    galat.email = "Format email tidak valid, contoh: nama@email.com.";
  else if (emailSudahAda(data.email))
    galat.email = "Email ini sudah terdaftar.";

  if (data.telepon === "") galat.telepon = "Nomor telepon wajib diisi.";
  else if (!polaTelepon.test(data.telepon))
    galat.telepon =
      "Nomor telepon harus diawali 08 atau +62 dan berisi 10 sampai 13 digit.";

  if (data.divisi === "") galat.divisi = "Pilih salah satu divisi.";
  return galat;
}

// Mencari email pendaftar yang sudah tersimpan agar tidak terjadi pendaftaran ganda.
function emailSudahAda(email) {
  let ada = false;
  for (let i = 0; i < pendaftar.length; i++) {
    if (pendaftar[i].email.toLowerCase() === email.toLowerCase()) {
      ada = true;
      break; // berhenti setelah ditemukan
    }
  }
  return ada;
}

// Menampilkan pesan galat pada kolom formulir dan menandai input yang belum valid.
function tampilkanGalat(galat) {
  const bidang = ["nama", "email", "telepon", "divisi"];
  bidang.forEach(function (b) {
    document.getElementById("err-" + b).textContent = galat[b] || "";
    document.getElementById(b).classList.toggle("invalid", Boolean(galat[b]));
  });
}

// ===== Tabel pendaftar =====
// Membuat ulang tabel pendaftar beserta status dan tombol aksi yang tersedia bagi admin.
function tampilkanTabel() {
  const tbody = document.getElementById("tabelAnggota");
  tbody.innerHTML = "";
  if (pendaftar.length === 0) {
    const baris = tbody.insertRow();
    const sel = baris.insertCell();
    sel.colSpan = 7;
    sel.className = "kosong";
    sel.textContent =
      "Belum ada pendaftar. Isi formulir di atas untuk menambah data.";
  }
  pendaftar.forEach(function (p, i) {
    const baris = tbody.insertRow();
    [i + 1, p.nama, p.email, p.telepon, p.divisi].forEach(function (nilai) {
      baris.insertCell().textContent = nilai;
    });

    const status = baris.insertCell();
    const labelStatus = document.createElement("span");
    labelStatus.className = "status-pendaftar " + p.status;
    labelStatus.textContent =
      p.status === "diterima"
        ? "Diterima"
        : p.status === "ditolak"
          ? "Ditolak"
          : "Menunggu";
    status.appendChild(labelStatus);

    const aksi = baris.insertCell();
    aksi.className = "aksi-pendaftar";

    if (isAdmin() && p.status === "menunggu") {
      const terima = document.createElement("button");
      terima.type = "button";
      terima.className = "terima";
      terima.textContent = "Terima";
      terima.dataset.id = p.id;
      terima.setAttribute("aria-label", "Terima pendaftar " + p.nama);

      const tolak = document.createElement("button");
      tolak.type = "button";
      tolak.className = "tolak";
      tolak.textContent = "Tolak";
      tolak.dataset.id = p.id;
      tolak.setAttribute("aria-label", "Tolak pendaftar " + p.nama);
      aksi.append(terima, tolak);
    }

    if (isAdmin()) {
      const hapus = document.createElement("button");
      hapus.type = "button";
      hapus.className = "hapus";
      hapus.textContent = "Hapus";
      hapus.dataset.id = p.id;
      hapus.setAttribute("aria-label", "Hapus pendaftar " + p.nama);
      aksi.appendChild(hapus);
    }
  });
  document.getElementById("totalAnggota").textContent = pendaftar.length;
}

// ===== Event handling =====
// Menjalankan semua pengaturan event setelah elemen HTML selesai dimuat.
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formAnggota");

  // Memulihkan data, menampilkan struktur dan tabel awal, lalu menyamakan status login admin.
  muatAnggotaDiterima();
  tampilkanPengurus("semua");
  tampilkanTabel();
  tampilStatusAdmin();

  // Memfilter kartu struktur kepengurusan ketika pilihan divisi berubah.
  document
    .getElementById("filterDivisi")
    .addEventListener("change", function (e) {
      tampilkanPengurus(e.target.value);
    });

  // Mengambil data formulir, melakukan validasi, lalu menyimpan pendaftar baru.
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = {
      id: Date.now(),
      nama: form.nama.value.trim(),
      email: form.email.value.trim(),
      telepon: form.telepon.value.trim(),
      divisi: form.divisi.value,
      alasan: form.alasan.value.trim(),
      status: "menunggu",
    };
    const galat = validasi(data);
    tampilkanGalat(galat);

    if (Object.keys(galat).length > 0) {
      tampilNotif(
        "Pendaftaran belum terkirim. Periksa kolom yang ditandai merah.",
        "err",
      );
      return;
    }
    pendaftar.push(data);
    simpanData();
    tampilkanTabel();
    form.reset();
    document.getElementById("sisaKarakter").textContent = "200";
    tampilNotif("Pendaftaran " + data.nama + " berhasil disimpan.", "ok");
  });

  // Menghapus semua pesan galat pada formulir ketika tombol reset diklik.
  document.getElementById("btnReset").addEventListener("click", function () {
    tampilkanGalat({});
  });

  // Memeriksa username dan password admin, kemudian menyimpan status login sementara.
  document.getElementById("formAdmin").addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("adminUsername").value.trim();
    const password = document.getElementById("adminPassword").value;
    if (username !== "admin" || password !== "himasi2026") {
      tampilNotif("Nama pengguna atau kata sandi admin salah.", "err");
      return;
    }
    sessionStorage.setItem(KUNCI_ADMIN, "true");
    document.getElementById("adminUsername").value = "";
    document.getElementById("adminPassword").value = "";
    tampilStatusAdmin();
    tampilkanTabel();
    tampilNotif("Anda masuk sebagai admin.", "ok");
  });

  // Menghapus sesi admin dan memperbarui tampilan tabel serta tombol aksi.
  document
    .getElementById("btnLogoutAdmin")
    .addEventListener("click", function () {
      sessionStorage.removeItem(KUNCI_ADMIN);
      tampilStatusAdmin();
      tampilkanTabel();
      tampilNotif("Sesi admin telah keluar.", "ok");
    });

  // Mengelola tombol terima, tolak, dan hapus pada tabel menggunakan event delegation.
  document
    .getElementById("tabelAnggota")
    .addEventListener("click", function (e) {
      const id = Number(e.target.dataset.id);
      if (!id) return;

      const peserta = pendaftar.find(function (p) {
        return p.id === id;
      });

      if (e.target.classList.contains("terima") && peserta) {
        if (!isAdmin()) {
          tampilNotif("Hanya admin yang dapat menerima pendaftar.", "err");
          return;
        }
        peserta.status = "diterima";
        simpanData();
        tambahAnggotaKeDivisi(peserta);
        tampilkanTabel();
        tampilNotif("Pendaftar " + peserta.nama + " diterima.", "ok");
        return;
      }

      if (e.target.classList.contains("tolak") && peserta) {
        if (!isAdmin()) {
          tampilNotif("Hanya admin yang dapat menolak pendaftar.", "err");
          return;
        }
        peserta.status = "ditolak";
        simpanData();
        tampilkanTabel();
        tampilNotif("Pendaftar " + peserta.nama + " ditolak.", "err");
        return;
      }

      if (!e.target.classList.contains("hapus")) return;
      if (!isAdmin()) {
        tampilNotif("Hanya admin yang dapat menghapus pendaftar.", "err");
        return;
      }
      if (peserta && peserta.status === "diterima") {
        hapusAnggotaDiterima(peserta);
      }
      pendaftar = pendaftar.filter(function (p) {
        return p.id !== id;
      });
      simpanData();
      tampilkanTabel();
      tampilNotif("Data pendaftar berhasil dihapus.", "ok");
    });
});
