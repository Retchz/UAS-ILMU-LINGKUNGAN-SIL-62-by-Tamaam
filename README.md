# Ilmu Lingkungan SIL2221 — Website Belajar Interaktif

Website statis untuk belajar Ilmu Lingkungan. Struktur teknisnya dibuat modular seperti website Mikrobiologi: halaman utama, file CSS, mesin interaksi, dan konten per kategori dipisahkan agar lebih mudah diperbaiki dan dikembangkan.

## Fitur

- Materi Kuliah UTS (P1–P7) dan UAS (P8–P14).
- Materi tambahan **Regulasi Lingkungan & Keanekaragaman Hayati**.
- Studi kasus pencemaran udara, air dan tanah, limbah padat/B3, serta limbah cair dengan publikasi dan informasi terbaru hingga 16 Desember 2026.
- Praktikum dan kalkulator interaktif.
- Cheatsheet, flashcard, glosarium, aplikasi sipil/lingkungan.
- Kuis pilihan ganda, soal latihan, prediksi ujian, tugas esai, dan jawaban model.
- Pencarian global dan daftar isi dinamis.
- Progres belajar tersimpan di `localStorage` browser, tanpa akun dan tanpa database.
- Responsif untuk laptop, tablet, dan ponsel.

## Struktur folder

```text
ilmu-lingkungan/
├── index.html
├── 404.html
├── README.md
├── .nojekyll
├── assets/
│   ├── app.js
│   └── style.css
└── content/
    ├── home.js
    ├── kuliah-uts.js
    ├── kuliah-uas.js
    ├── regulasi.js
    ├── kasus-pencemaran.js
    ├── praktikum.js
    ├── cheatsheet.js
    ├── hafalan.js
    ├── glosarium.js
    ├── aplikasi.js
    ├── latihan.js
    ├── ujian.js
    ├── tugas-esai.js
    └── jawaban-model.js
```

## Menjalankan di komputer

1. Ekstrak ZIP.
2. Buka `index.html` di browser.
3. Jika browser membatasi file lokal, jalankan server lokal sederhana dari folder ini:

   ```bash
   python -m http.server 8000
   ```

4. Buka `http://localhost:8000`.

## Deploy ke GitHub Pages

1. Buat repository GitHub baru, misalnya `ilmu-lingkungan`.
2. Unggah **seluruh isi folder** ini ke root repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses publikasi selesai. Situs akan tersedia pada alamat `https://USERNAME.github.io/ilmu-lingkungan/`.

Tidak diperlukan Node.js, database, backend, atau API key.

## Cara memperbarui materi

- Materi tiap kategori berada di folder `content/`.
- Tampilan berada di `assets/style.css`.
- Navigasi, pencarian, kuis, flashcard, glosarium, kalkulator, dan progres berada di `assets/app.js`.
- Untuk menambah halaman, buat file JS baru yang menambahkan objek ke `window.CONTENT`, lalu daftarkan file tersebut di `index.html` sebelum `assets/app.js`.

## Catatan akademik

- Materi kuliah dan praktikum dipertahankan dari berkas panduan yang diberikan.
- Materi regulasi diringkas sebagai pengantar pembelajaran, bukan pendapat hukum untuk perkara tertentu. Periksa status peraturan terbaru pada JDIH/BPK sebelum mengutip pasal dalam tugas akademik.
- Data kasus ditautkan ke sumber resmi, publikasi, atau media yang disebutkan. Perhatikan lokasi, periode, metode, dan denominator sebelum membandingkan angka dari sumber berbeda.
- Kasus 2026 bersifat dinamis. Perbarui tanggal dan tautan jika website akan digunakan pada semester berikutnya.
