# Portofolio

- `index.html`: halaman utama. `proyek/`: satu halaman per proyek (isinya dibangun dari `js/data.js`).
- `js/data.js` (Indonesia) dan `js/data-en.js` (Inggris): semua teks. Urutan item di kedua file harus sama.
- `css/style.css`: gaya dan warna (lihat `:root`). `js/lang.js`: bahasa, menu, animasi bersama. `js/app.js`: halaman utama. `js/case.js`: halaman proyek.
- `img/foto.jpg`: foto profil. `img/proyek/<slug>/`: foto tiap proyek.

## Menambah proyek
1. Tambah satu blok di `projects` pada `js/data.js` dan terjemahannya di `js/data-en.js` (urutan sama).
2. Salin `proyek/template-proyek.html` menjadi `proyek/<slug>.html`, lalu ganti `data-slug` dan judul.
3. Foto: taruh di `img/proyek/<slug>/`, isi `img: "sampul.webp"` untuk sampul kartu, dan daftar `gallery: [["01-nama.webp","keterangan"]]`.
- `flag: "masked"` menampilkan catatan data disamarkan, `flag: "dummy"` catatan data contoh.

## Publikasi
GitHub Pages (Settings > Pages > branch `main`) atau Netlify.
