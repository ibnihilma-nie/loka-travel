# LOKA — Jelajah Nusantara

Situs wisata Indonesia dengan tiga pilihan destinasi dan rencana perjalanan harian yang bisa disesuaikan. Perjalanan dimulai di Raja Ampat. Pilihan lain mencakup Bali dan kawasan Borobudur di Magelang.

## Menjalankan

Buka `index.html` di peramban modern. Untuk pengembangan dengan penyimpanan peramban yang konsisten, jalankan `python -m http.server 8000` dari folder proyek lalu buka http://localhost:8000/. Tidak perlu langkah build atau kunci API. Situs juga dapat disajikan dari subdirektori.

## Mengubah isi

- `destinations.js` memuat deskripsi, pilihan kegiatan, dan rujukan untuk setiap daerah.
- `app.js` mengatur navigasi, interaksi panorama, dan rencana perjalanan.
- `styles.css` mengatur desain desktop dan perangkat seluler.
- `assets/` memuat ilustrasi WebP, audio, dan font lokal.

Rencana disimpan di penyimpanan lokal peramban pada alamat situs yang sama. Pengguna bisa mengunduh salinannya. Data perjalanan tidak dikirim ke server. Rute bersifat contoh, tanpa layanan pemesanan, jadwal kapal langsung, atau transaksi.

## Kredit

Komposisi halaman terinspirasi [Wild di MotionSites](https://motionsites.ai/design/wild-pill-hero). Kode, logo dan tata letak dibuat untuk LOKA. Panorama pulau melayang adalah ilustrasi fantasi buatan AI dan musik latar merupakan instrumental orisinal buatan AI. Sumber wisata ditautkan di tiap destinasi. Font Manrope dilengkapi lisensi SIL Open Font License di folder aset.
