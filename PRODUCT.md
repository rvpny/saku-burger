# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Campuran tiga segmen, tanpa satu yang diprioritaskan: pekerja di sekitar Kemang yang makan siang cepat, anak muda yang nongkrong malam, dan keluarga/grup akhir pekan yang memesan banyak. Semua berbahasa Indonesia dan memesan lewat ponsel maupun desktop.

## Product Purpose

Saku Burger adalah smash burger shop di Kemang, Jakarta Selatan, yang menjual burger daging giling sendiri lewat storefront digital: katalog lengkap, detail produk dengan varian dan topping, keranjang, checkout dengan metode pembayaran, reservasi meja, panel admin, live chat, dan notifikasi realtime. Situs ini juga menjadi demo paket Pro portofolio: semua alur toko harus terasa lengkap dan bisa dicoba, sementara transaksi, pembayaran, chat, dan admin disimulasikan di klien.

## Positioning

Burger yang jujur dan dikerjakan dengan tangan: daging digiling tiap pagi, dipanggang di besi panas 250°C, tanpa freezer besar dan tanpa drama. Identitasnya bukan "burger mewah", tapi keterbukaan proses dan rasa yang konsisten.

## Operating Context

- Lokasi nyata di Jl. Kemang Raya No. 8, Jakarta Selatan 12730; telepon/WhatsApp (+62) 812-3456-7890.
- Jam buka: Senin–Kamis 11.00–23.00, Jumat–Sabtu 11.00–24.00, Minggu 11.00–22.00.
- Pengunjung memesan dari ponsel (ambil, antar, dine-in), atau memesan meja lewat reservasi.
- Admin memakai panel untuk melihat penjualan, pesanan, pelanggan, stok produk, dan notifikasi.
- Situs berjalan sebagai aplikasi Next.js statis tanpa backend; state hanya hidup di sesi browser.

## Capabilities and Constraints

- Katalog dengan kategori (Burger, Sides, Minuman, Dessert), pencarian, filter, detail produk, pilihan ekstra topping, dan jumlah.
- Keranjang, checkout, metode pembayaran QRIS / Virtual Account / GoPay / OVO / COD (semua simulasi UI).
- Reservasi meja, live chat, notifikasi, dan panel admin (statistik, grafik penjualan, pesanan, pelanggan, produk).
- Tidak ada pembayaran asli, websocket, autentikasi, atau penyimpanan server. Jangan mengklaim hal-hal itu ada.
- Bahasa antarmuka Indonesia; harga dalam rupiah.

## Brand Commitments

- Nama Saku Burger, lokasi Kemang/Jakarta, dan suara Indonesia yang langsung, hangat, sedikit kering ("Enak, bukan drama"; "Yang habis, ya habis") adalah komitmen.
- Keterbukaan proses (giling sendiri, besi panas, tanpa freezer) adalah klaim merek yang harus tetap terlihat.
- Logo dan aset hanya sebatas favicon SVG dan ilustrasi burger buatan sendiri; tidak ada foto makanan asli.

## Evidence on Hand

- Menu dan harga asli di `lib/data.js` (burger, sides, minuman, dessert, ekstra, jam buka, metode bayar).
- Data admin simulasi di `lib/adminData.js` (statistik, grafik mingguan, pesanan, pelanggan, notifikasi).
- Ilustrasi burger SVG dan favicon di `public/favicon.svg`.
- Tidak ada testimoni, rating, sertifikasi, foto, atau data pelanggan asli. Pekerjaan berikutnya tidak boleh mengarang hal-hal itu sebagai nyata.

## Product Principles

1. Menu dan pemesanan dulu: pengunjung harus bisa melihat apa yang dijual dan memesan tanpa hambatan.
2. Jujur soal proses dan soal batasan: tampilkan apa yang benar-benar dibuat, jangan mengarang bukti.
3. Suara manusia, bukan korporat: kalimat pendek, jelas, dan punya kepribadian.
4. Satu toko utuh: storefront, admin, chat, dan notifikasi adalah satu pengalaman yang koheren.
5. Cepat di ponsel, tidak kehilangan karakter di desktop.
