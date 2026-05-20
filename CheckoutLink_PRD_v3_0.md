# PRD — CheckoutLink
**Versi:** v3.0 – Final untuk Pengembangan  
**Status:** Disetujui untuk Implementasi  
**Tanggal:** 20 Mei 2026  
**Owner:** Product / IT Consultant  
**Nama Produk:** CheckoutLink  

---

## 1. Ringkasan Produk
CheckoutLink adalah halaman penyelesaian pesanan cepat (*direct order completion page*) untuk brand owner yang telah berinteraksi dengan pelanggan melalui chat (WhatsApp Catalog, Instagram DM, dan saluran serupa). Produk ini bukan webstore penuh, melainkan digunakan pada tahap akhir transaksi, saat pelanggan sudah mengonfirmasi produk dan hanya perlu mengisi data pengiriman, memilih ekspedisi, memilih metode pembayaran, lalu mengirim konfirmasi order.

Fokus utama produk ini adalah ringkas, *mobile-first*, dan selesai dalam waktu singkat.

## 2. Latar Belakang Masalah
Brand owner kecil dan pelaku UMKM sering menjual melalui chat. Setelah pelanggan tertarik, proses selanjutnya sering tidak rapi:

- Data pelanggan diketik manual, rawan salah.
- Alamat tidak terstruktur.
- Pilihan ekspedisi tidak konsisten.
- Metode pembayaran tercampur dan tidak seragam.
- Admin/CS harus mengulang-ulang pertanyaan untuk mencatat pesanan.

Webstore penuh terlalu berat untuk kebutuhan ini. Yang dibutuhkan hanyalah halaman finalisasi yang cepat, jelas, dan sangat mudah diisi dari ponsel.

## 3. Tujuan Produk
- Menyediakan halaman order cepat pasca-konfirmasi produk melalui chat.
- Mengurangi friksi pengisian data pengiriman dan pembayaran.
- Membantu brand owner menutup transaksi lebih rapi tanpa webstore.
- Meminimalkan kesalahan input manual.
- Menjadi layanan gratis yang mudah diadopsi, terutama untuk brand owner pemula.

## 4. Non-Goals (Versi Awal)
Fitur yang tidak termasuk dalam MVP:

- Katalog produk lengkap.
- Browsing banyak produk.
- Keranjang multi-item dengan kuantitas dinamis (hanya item yang sudah dikonfirmasi).
- Login/wallet pelanggan.
- Sistem review/rating.
- Upsell/cross-sell.
- COD (*Cash on Delivery*).
- Marketplace multi-seller.
- Inventaris enterprise.
- Promo engine kompleks.
- Membership/subscription.
- Perhitungan ongkos kirim otomatis (hanya pemilihan ekspedisi).
- *Payment gateway* terintegrasi (pada MVP, hanya menampilkan metode pembayaran yang diarahkan ke konfirmasi manual/admin).

## 5. Target Pengguna

### 5.1 Primary User – Brand Owner / UMKM
- Menjual melalui chat dan katalog WhatsApp.
- Belum memerlukan webstore penuh.
- Ingin proses order yang lebih rapi dan profesional.
- Membutuhkan link finalisasi order yang dapat dikirim langsung ke pelanggan.

### 5.2 Secondary User – Admin / CS Brand
- Menerima order dari link CheckoutLink.
- Memeriksa detail pelanggan, alamat, ekspedisi, dan metode pembayaran.
- Mengubah status order dan memproses pesanan lebih konsisten.

### 5.3 End User – Customer / Pembeli
- Sudah tertarik dan mengonfirmasi produk ke brand owner.
- Ingin menyelesaikan pembelian tanpa chat panjang.
- Lebih nyaman mengisi form singkat dari HP.

## 6. Value Proposition
- **Brand owner:** Menutup order lebih cepat, mengurangi salah input, terlihat profesional, cukup kirim satu link.
- **Customer:** Tinggal isi data penting, alur jelas, selesai dalam <60 detik.
- **Perusahaan:** Layanan gratis untuk akuisisi brand owner, jembatan ke layanan premium di masa depan.

## 7. Product Positioning
CheckoutLink adalah halaman finalisasi order cepat dari katalog chat, bukan toko online penuh. Posisinya berada di tahap akhir transaksi, setelah pelanggan memutuskan membeli.

## 8. Prinsip Desain Produk
- Sangat sederhana – hanya elemen yang diperlukan.
- *Mobile-first* – diisi dari ponsel dengan satu tangan.
- Minim langkah – sedikit interaksi, langsung ke tujuan.
- Minim distraksi – tidak ada banner atau rekomendasi produk lain.
- Familiar – pola form yang umum dipakai di aplikasi lokal.
- Cepat – target waktu pengisian <60 detik dari membuka link hingga submit.

## 9. User Flow Utama (End-to-End)
1. Customer melihat produk di WhatsApp Catalog / katalog chat.
2. Customer menghubungi brand owner untuk konfirmasi.
3. Brand owner membuat/menyalin link CheckoutLink unik dan mengirimkannya.
4. Customer membuka halaman order (*public order page*).
5. Halaman menampilkan ringkasan pesanan yang sudah dikonfirmasi.
6. Customer mengisi: nama, nomor HP (WhatsApp), alamat lengkap.
7. Customer memilih ekspedisi dari opsi yang disediakan brand owner.
8. Customer memilih metode pembayaran (transfer bank, QRIS, e-wallet).
9. Customer menekan tombol **“Konfirmasi Pesanan”**.
10. Order tersimpan, customer diarahkan ke halaman sukses dengan Order ID.
11. (Opsional) Tombol **“Chat Admin via WhatsApp”** untuk konfirmasi lebih lanjut.

## 10. Scope MVP

### 10.1 Halaman Pelanggan (Public Order Page)
- Ringkasan pesanan: foto produk (jika ada), nama produk, varian, jumlah, harga satuan, total.
- Form input wajib:
  - Nama lengkap
  - Nomor WhatsApp/HP
  - Alamat lengkap (field teks bebas)
- Form opsional:
  - Catatan tambahan
  - Patokan alamat
- Pilihan ekspedisi (nama kurir yang telah diaktifkan brand owner).
- Pilihan metode pembayaran (bank transfer, QRIS, e-wallet – nama spesifik dikonfigurasi).
- Tombol Konfirmasi yang mencolok.

### 10.2 Halaman Sukses (Success Page)
- Menampilkan Order ID unik.
- Ringkasan singkat pesanan.
- Instruksi lanjutan (misal: “Tim kami akan segera menghubungi Anda”).
- Tombol **“Chat Admin via WhatsApp”** yang membuka link WhatsApp ke nomor brand owner dengan pesan terformat.

### 10.3 Dashboard Admin (Brand Owner)
- **Daftar Order Masuk:** Tabel dengan kolom Order ID, Nama, Produk, Total, Status, Tanggal.
- **Detail Order:** Modal/halaman detail dengan semua data.
- **Update Status:** Pilihan status (Pending, Diproses, Dikirim, Selesai, Batal).
- **Pencarian & Filter:** Berdasarkan Order ID, nama, status, tanggal.
- **Export:** Unduh data order (`.csv` atau `.xlsx`).
- **Konfigurasi (Settings):**
  - Kelola template order page (buat baru, edit produk, harga, varian).
  - Atur daftar ekspedisi yang tersedia (nama, status aktif).
  - Atur metode pembayaran (nama, detail, status aktif).

## 11. Functional Requirements

### 11.1 Public Order Page
- Akses: URL unik per template, format `/[slug]`.
- Data: Tampilan dinamis berdasarkan konfigurasi brand owner.
- Validasi Form:
  - Nama: wajib, min 3 karakter.
  - No. HP: wajib, format angka, min 10 digit (validasi awal).
  - Alamat: wajib, min 10 karakter.
  - Ekspedisi: wajib dipilih.
  - Pembayaran: wajib dipilih.
- Submit: tombol **“Konfirmasi Pesanan”** – memproses payload ke API.
- Error handling: tampilkan pesan validasi inline dan error jaringan.

### 11.2 Form & Data Input

| Field | Wajib | Tipe | Keterangan |
|---|---:|---|---|
| nama | ya | text | Nama lengkap penerima |
| no_whatsapp | ya | text | Nomor WA aktif, diawali 08... |
| alamat | ya | textarea | Alamat lengkap, termasuk kota/kecamatan |
| catatan | tidak | textarea | Catatan tambahan dari customer |
| patokan | tidak | text | Patokan alamat (opsional) |
| shipping_method_id | ya | select | ID metode ekspedisi terpilih |
| payment_method_id | ya | select | ID metode pembayaran terpilih |

### 11.3 Ekspedisi
Brand owner mengelola daftar kurir (nama, status aktif) di dashboard. Customer hanya melihat opsi yang aktif. Tidak ada kalkulasi ongkir otomatis — murni pemilihan jasa kirim.

### 11.4 Pembayaran
Brand owner mengelola metode pembayaran (nama, detail seperti nomor rekening, instruksi) di dashboard. Customer memilih salah satu metode yang aktif.

Contoh: “Transfer BCA 1234567890 a.n. Brand”, “QRIS (scan kode)”, “GoPay 0812xxxx”.

Tidak ada integrasi *payment gateway*; pembayaran diverifikasi manual oleh admin.

### 11.5 Order Submission
- Setiap submit menghasilkan Order ID unik (format `CL-xxxxx` atau timestamp).
- Data disimpan di database dengan status awal `pending`.
- Respons sukses mengirim data ringkasan untuk ditampilkan di halaman sukses.

### 11.6 Admin Dashboard
- List order dengan paginasi, sort, filter.
- Detail order: semua field input + ringkasan produk.
- Ubah status order dengan daftar pilihan: `pending`, `confirmed`, `processing`, `shipped`, `completed`, `cancelled`.
- Fitur cari berdasarkan Order ID, nama pelanggan.
- Filter rentang tanggal.
- Export CSV dengan data order terpilih/semua.

### 11.7 Order Page Template Management
Brand owner dapat membuat beberapa template halaman order (misal untuk produk berbeda).

Setiap template memiliki: slug unik, judul, daftar item pesanan (nama produk, varian, harga satuan, qty default), foto opsional.

Slug otomatis dari judul, bisa diedit.

## 12. Non-Functional Requirements
- **Kinerja:** Halaman harus dimuat dalam <2 detik pada koneksi 3G.
- **Keamanan:** Data pelanggan terenkripsi dalam penyimpanan, akses API menggunakan autentikasi token untuk dashboard admin.
- **Responsif:** Tampilan optimal pada viewport mobile 360px hingga desktop.
- **Reliabilitas:** Order harus tercatat tanpa kehilangan data; gunakan transaksi database saat menyimpan order.
- **Maintainability:** Struktur kode modular (frontend components, backend services) agar mudah dikembangkan.
- **Ketersediaan:** Target uptime 99,5%.

## 13. Information Architecture

### Public
- `/order/[slug]` – Halaman Order
- `/order/success?order_id=...` – Halaman Sukses
- `/order/unavailable` – Halaman jika template tidak aktif

### Admin (Brand Owner)
- `/admin/login` – Login sederhana (email & password)
- `/admin/dashboard` – Overview statistik ringan (total order hari ini, pending)
- `/admin/orders` – Daftar order
- `/admin/orders/[id]` – Detail order
- `/admin/templates` – Kelola template halaman order
- `/admin/templates/[id]/edit` – Edit template
- `/admin/settings/shipping` – Kelola ekspedisi
- `/admin/settings/payments` – Kelola pembayaran
- `/admin/settings/brand` – Profil brand (nama, logo, kontak)

## 14. Struktur Halaman (Detail untuk Frontend)

### 14.1 Halaman Order (Mobile-first)
- Header: Logo brand, judul template “Konfirmasi Pesanan Anda”.
- Ringkasan Pesanan (Card):
  - Gambar produk (jika ada), nama produk, varian (contoh: “Warna: Hitam”), jumlah, harga satuan, total.
- Form Data Diri:
  - Nama Lengkap (input text)
  - No. WhatsApp (input tel)
  - Alamat Lengkap (textarea)
  - Patokan (input text, opsional)
  - Catatan (textarea, opsional)
- Pilih Ekspedisi: Radio button atau dropdown dengan daftar nama kurir.
- Pilih Metode Pembayaran: Daftar dengan nama metode dan detail singkat (nomor rekening), pilih salah satu.
- Tombol Konfirmasi: Full-width, warna kontras, teks “Konfirmasi Pesanan”. Sticky di bagian bawah saat scroll.
- Footer minimal: “Diberdayakan oleh CheckoutLink” (bisa dihilangkan di versi berbayar).

### 14.2 Halaman Sukses
- Centang besar/ikon sukses.
- Teks “Pesanan Anda Telah Diterima!”
- Order ID (dapat disalin).
- Ringkasan singkat: produk, total.
- Instruksi: “Silakan lakukan pembayaran sesuai metode yang dipilih. Tim kami akan segera memproses.”
- Tombol “Chat via WhatsApp” (link `https://wa.me/nomorbrand?text=Halo, saya sudah order [Order ID]`).

### 14.3 Halaman Error/Unavailable
Tampil jika template tidak ditemukan atau dinonaktifkan.

Pesan: **“Halaman ini tidak tersedia.”**

## 15. UX & Content Guidelines
Microcopy (Bahasa Indonesia santun & jelas):
- “Konfirmasi pesanan Anda”
- “Isi data pengiriman”
- “Pilih ekspedisi”
- “Pilih metode pembayaran”
- “Selesaikan Pesanan”

Tata letak:
- Satu kolom.
- Jarak yang cukup antar elemen.
- Label di atas input.

Validasi:
- Pesan error ditampilkan di bawah field, contoh: “Nama harus diisi (min. 3 karakter)”.

Tombol CTA:
- Warna hijau/tegas.
- Teks putih.
- Padding besar.

Hindari:
- Pop-up.
- Navigasi keluar.
- Informasi berlebihan.

## 16. Success Metrics
- Jumlah brand owner terdaftar.
- Jumlah template order page dibuat.
- Tingkat konversi: *(order sukses / kunjungan halaman)* target >60%.
- Rata-rata waktu pengisian: <60 detik.
- Penurunan keluhan input manual dari brand owner (survei kualitatif).
- Jumlah order yang diproses per brand per bulan.

## 17. Key Risks & Mitigation

| Risiko | Mitigasi |
|---|---|
| Form terasa panjang meskipun minimal | Hanya field wajib yang benar-benar esensial; gunakan desain satu kolom yang cepat di-scroll. |
| Customer enggan isi alamat detail | Berikan contoh placeholder; alamat bisa diisi singkat jika sudah dikenal brand. |
| Brand owner meminta fitur kompleks terlalu dini | Komunikasikan roadmap; sediakan kustomisasi terbatas. |
| Keamanan data pelanggan | Terapkan HTTPS, validasi input, simpan data di environment aman. |
| Order tidak tersimpan karena error server | Gunakan transaksi database dan tampilkan pesan error yang jelas; log error. |

## 18. Product Differentiation
- Bukan toko online atau katalog — hanya checkout.
- Tanpa login pelanggan — *barrier* minimal.
- Link tunggal yang bisa dikirim via chat apa pun.
- Konfigurasi per brand owner — setiap penjual punya halaman order sendiri.
- Murni finalisasi transaksi chat-based — selaras dengan kebiasaan *social commerce* Indonesia.

## 19. Monetization Strategy
Layanan dasar gratis dengan fitur terbatas:

- Maksimal 5 template order aktif.
- Branding “Powered by CheckoutLink” di halaman.

Rencana Paid Tier (masa depan):
- Hapus branding.
- Custom domain.
- Template lebih banyak.
- Dashboard analytics.
- Multi-admin.
- Notifikasi otomatis (WhatsApp/email).
- Integrasi payment gateway.

## 20. MVP Release Strategy

### Phase 1 – Super Simple Order Page (Publik)
- Halaman order publik dengan form minimal.
- Ringkasan produk dinamis dari template.
- Submit order → simpan ke database → halaman sukses.
- WhatsApp button di halaman sukses.

### Phase 2 – Admin Operations
- Dashboard brand owner (login sederhana).
- Manajemen template order page (CRUD).
- Daftar order, detail, ubah status.
- Pencarian, filter, export CSV.
- Manajemen metode ekspedisi & pembayaran.

### Phase 3 – Optimization & Analytics
- Dashboard analitik ringan (grafik order harian).
- Perbaikan UX berdasarkan data.
- Template default untuk brand baru.

## 21. Data Model (Entity Relationship)

```mermaid
erDiagram
    BRAND ||--o{ ORDER_PAGE : has
    ORDER_PAGE ||--o{ ORDER : receives
    ORDER ||--o{ ORDER_ITEM : contains
    BRAND ||--o{ SHIPPING_METHOD : defines
    BRAND ||--o{ PAYMENT_METHOD : defines
    ORDER }o--|| SHIPPING_METHOD : uses
    ORDER }o--|| PAYMENT_METHOD : uses
```

### 21.1 Tabel `brands`

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | UUID / serial | Primary key |
| name | string | Nama brand |
| logo_url | string? | URL logo |
| contact_phone | string | Nomor WA admin (untuk tombol chat) |
| description | text? | Deskripsi singkat |
| created_at | timestamp |  |

### 21.2 Tabel `order_pages`

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | UUID / serial |  |
| brand_id | FK | Referensi brand |
| slug | string unique | Contoh: `tas-anyaman-01` |
| title | string | Judul halaman |
| status | enum(`active`,`inactive`) |  |
| product_name | string | Nama produk yang ditampilkan |
| variant | string? | Varian (misal “Hitam, Ukuran M”) |
| price | decimal | Harga satuan |
| quantity | integer default 1 | Kuantitas default (bisa diubah? MVP tetap default) |
| image_url | string? | Gambar produk |
| created_at | timestamp |  |

Catatan: Untuk kesederhanaan MVP, satu `order_page` hanya mendukung satu item (tidak multi-item). Jika ingin multi-item, bisa ditambahkan entitas `order_page_items` di masa depan.

### 21.3 Tabel `orders`

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | UUID / serial |  |
| order_code | string unique | Format `CL` + timestamp/digit |
| order_page_id | FK | Dari halaman mana order masuk |
| customer_name | string |  |
| customer_phone | string |  |
| customer_address | text |  |
| customer_landmark | string? | Patokan |
| notes | text? | Catatan |
| shipping_method_id | FK | Metode ekspedisi terpilih |
| payment_method_id | FK | Metode pembayaran terpilih |
| total_amount | decimal | Dihitung dari `price * qty` |
| status | enum(`pending`,`confirmed`,`processing`,`shipped`,`completed`,`cancelled`) | Default `pending` |
| created_at | timestamp |  |

### 21.4 Tabel `order_items` (untuk perluasan, MVP bisa hanya menyimpan di `order_pages`)

| Kolom | Tipe |
|---|---|
| id | UUID / serial |
| order_id | FK |
| product_name | string |
| variant | string? |
| quantity | integer |
| unit_price | decimal |
| subtotal | decimal |

### 21.5 Tabel `shipping_methods`

| Kolom | Tipe |
|---|---|
| id | UUID / serial |
| brand_id | FK |
| name | string (contoh: JNE REG, J&T Express) |
| active | boolean default true |

### 21.6 Tabel `payment_methods`

| Kolom | Tipe |
|---|---|
| id | UUID / serial |
| brand_id | FK |
| name | string (contoh: Transfer BCA) |
| details | text (nomor rekening, instruksi) |
| active | boolean default true |

## 22. API & Integration Requirements

### 22.1 Public API (Tanpa Autentikasi)
- `GET /api/public/page/{slug}` → Mengembalikan data `order_page`, `shipping_methods` aktif, `payment_methods` aktif.
- `POST /api/public/order` → Menerima payload order (`customer_name`, `phone`, `address`, `shipping_method_id`, `payment_method_id`, `notes`, dll.), validasi, simpan, mengembalikan `order_code` dan data sukses.

### 22.2 Admin API (Dengan JWT Token dari Login)
- `POST /api/admin/login` – Login brand owner.
- `GET /api/admin/orders` – List order (dengan query param `search`, `status`, `date`, `page`).
- `GET /api/admin/orders/{id}` – Detail order.
- `PATCH /api/admin/orders/{id}/status` – Ubah status.
- `GET /api/admin/templates` – List template order page.
- `POST /api/admin/templates` – Buat template baru.
- `PUT /api/admin/templates/{id}` – Update template.
- `DELETE /api/admin/templates/{id}` – Hapus template.
- `GET/POST/PUT/DELETE /api/admin/shipping-methods` – CRUD ekspedisi.
- `GET/POST/PUT/DELETE /api/admin/payment-methods` – CRUD metode pembayaran.
- `GET /api/admin/brand` – Profil brand, bisa update.

### 22.3 Integrasi Pihak Ketiga (Opsional untuk MVP, Disiapkan Arsitekturnya)
- WhatsApp API: Untuk tombol chat di success page (*URL scheme* `wa.me` sudah cukup). Tidak ada integrasi API backend.
- Export CSV: Generate file di backend.

## 23. Testing Strategy
- **Unit Test:** Validasi payload order, logika bisnis (status flow), format Order ID.
- **Integration Test:** API endpoint publik dan admin, penyimpanan database.
- **End-to-End Test:** Flow utama customer: buka link → isi form → submit → lihat success page → klik chat WA.
- **Mobile Responsiveness Test:** BrowserStack atau simulator untuk berbagai device.
- **Security Test:** Pastikan admin API hanya bisa diakses dengan token valid, slug injection dicegah.
- **Performance Test:** Load test pada halaman order page, target <100ms respon API.

## 24. Deployment Considerations
- **Frontend:** Aplikasi React/Next.js atau Vue/Nuxt, di-deploy ke Vercel/Netlify.
- **Backend:** Node.js (Express/Nest) atau Laravel, di-deploy ke layanan cloud (Railway, Heroku, AWS).
- **Database:** PostgreSQL/MySQL.
- **CI/CD:** GitHub Actions untuk testing otomatis sebelum *merge*, auto-deploy ke staging.
- **Environment Variables:** URL API, secret JWT, database connection.
- **Domain:** Sementara gunakan subdomain `checkoutlink.example.com` untuk production.

## 25. Acceptance Criteria MVP
MVP dinyatakan siap rilis jika:

- Brand owner dapat mendaftar/login dan membuat template order page.
- Setiap template menghasilkan link unik (slug) yang bisa dibuka.
- Halaman publik menampilkan ringkasan produk, form, pilihan ekspedisi & pembayaran.
- Customer dapat mengisi dan submit order; validasi berfungsi.
- Order tersimpan dengan status `pending`, muncul di dashboard admin.
- Admin dapat melihat detail order, mengubah status.
- Halaman sukses menampilkan Order ID dan tombol chat WhatsApp berfungsi.
- Tampilan optimal di mobile (360px) dan loading cepat.
- Export data order berfungsi.
- Tidak ada error yang tidak tertangani.

## 26. Rekomendasi Peluncuran
Target awal:
- Brand owner UMKM yang sudah menjual via WhatsApp.
- Kategori: fashion, kerajinan, makanan ringan.
- Promosi melalui komunitas UMKM dan sosial media.

## 27. Final Summary
CheckoutLink adalah link order cepat yang hanya fokus pada finalisasi transaksi setelah pelanggan siap membeli. Dengan antarmuka minimalis satu halaman, produk ini membantu brand owner kecil menutup penjualan lebih profesional tanpa perlu webstore penuh. Seluruh interaksi didesain untuk mobile, aman, dan selesai dalam waktu singkat.

## 28. Next Steps untuk Tim Pengembang
- **Frontend:** Buat komponen halaman order sesuai struktur di atas, integrasikan dengan API publik.
- **Backend:** Rancang database sesuai model, buat API publik dan admin.
- **Integration:** Hubungkan frontend dan backend, uji end-to-end.
- **Deploy:** Siapkan environment staging, lakukan testing menyeluruh.
- **Testing:** Jalankan unit, integration, dan E2E test.
- **Go-Live:** Rilis ke production, monitor performa dan bug.

Dokumen ini akan digunakan sebagai acuan utama seluruh siklus pengembangan.
