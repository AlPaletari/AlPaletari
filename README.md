# Portofolio Digital Siswa DKV — SMKN 6 Makassar

Website portofolio statis menggunakan HTML, CSS, dan JavaScript murni. Tidak membutuhkan database, backend, framework, atau proses build. Dirancang agar dapat dipublikasikan langsung melalui GitHub Pages.

## Isi folder

- `index.html` — struktur dan konten halaman.
- `styles.css` — tampilan responsif untuk desktop, tablet, dan ponsel.
- `script.js` — menu ponsel, filter galeri, dan detail studi kasus karya.
- `assets/` — gambar ilustrasi placeholder untuk galeri.

## Cara mengganti konten

1. Buka `index.html` menggunakan Visual Studio Code atau editor teks.
2. Cari teks di dalam tanda kurung siku, misalnya `[Nama Lengkap]`, `[Kelas / Angkatan]`, `[Nama Perusahaan / Industri]`, lalu ganti dengan data yang benar.
3. Ganti foto profil placeholder pada bagian `.portrait-placeholder`. Cara termudah: letakkan foto Anda di folder `assets`, lalu ubah blok tersebut menjadi elemen `<img>` dengan alamat file foto Anda.
4. Ganti gambar placeholder karya di folder `assets`. Pertahankan nama file agar tidak perlu mengubah HTML, atau ubah `src` gambar pada kartu karya sesuai nama file baru.
5. Lengkapi deskripsi proyek di bagian `const projects` pada `script.js`. Urutan data harus mengikuti urutan kartu proyek di `index.html`.
6. Ganti tautan email, Instagram, Behance, dan file CV pada bagian Kontak. Untuk CV, simpan PDF di folder `assets` dengan nama `CV-Nama-Siswa.pdf`, atau ubah alamat tautannya.
7. Hapus bagian dokumentasi/sertifikat yang tidak digunakan, atau ganti placeholder dengan foto/dokumen yang aman dipublikasikan.

## Mengganti foto profil

Contoh elemen yang dapat digunakan di dalam `.hero-art`:

```html
<img class="profile-photo" src="assets/foto-profil.jpg" alt="Foto profil [Nama Lengkap]">
```

Tambahkan aturan CSS berikut di bagian akhir `styles.css`:

```css
.profile-photo {
  position: absolute;
  top: 76px;
  left: 50%;
  transform: translateX(-50%);
  width: 245px;
  height: 310px;
  object-fit: cover;
  object-position: center;
  box-shadow: 14px 14px 0 var(--lime);
}
```

## Publikasi melalui GitHub Pages

1. Buat repository baru di GitHub, misalnya `portofolio-dkv`.
2. Unggah seluruh isi folder ini ke root repository. Pastikan `index.html` berada langsung di root, bukan di dalam folder lain.
3. Buka **Settings → Pages** pada repository.
4. Di bagian **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
6. Tunggu proses publikasi GitHub Pages selesai. Alamat website akan muncul pada bagian Pages.

## Catatan etika publikasi

- Pastikan karya dan dokumentasi industri telah mendapat izin publikasi.
- Jangan memublikasikan data pelanggan, dokumen internal, strategi bisnis, atau informasi rahasia perusahaan.
- Jangan menampilkan NIS/NISN, alamat rumah, nomor pribadi, tanda tangan, atau data sensitif lainnya.
- Jelaskan kontribusi pribadi secara jujur, terutama untuk karya yang dikerjakan bersama tim.
- Periksa kembali semua tautan dan tampilan ponsel sebelum membagikan website.

Website menggunakan Google Fonts sebagai font eksternal. Jika ingin tampilan font tetap tersedia tanpa koneksi ke layanan tersebut, hapus elemen Google Fonts pada `index.html`; website tetap berjalan dengan font cadangan sistem.
