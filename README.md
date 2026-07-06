# 🌟 Heaven SMP - Official Landing Page

<div align="center">
  <img src="public/logo.png" alt="Heaven SMP Logo" width="180px" style="margin-bottom: 20px;" />
  <img src="public/hero-bg.webp" alt="Heaven SMP Hero Banner" width="100%" style="border-radius: 12px; border: 1px solid rgba(14, 165, 233, 0.2);" />
  
  <p align="center" style="margin-top: 15px;">
    <strong>Server Minecraft Celestial Fantasy dengan Konsep Floating Island & Sky Kingdom</strong>
  </p>
</div>

---

Halo semuanya! Selamat datang di repositori resmi website **Heaven SMP**. Website ini adalah landing page informatif satu halaman (Single Page Application) yang dibangun dengan sentuhan seni tingkat tinggi untuk menyajikan informasi resmi seputar server Minecraft Heaven SMP.

Website ini didesain khusus agar terasa damai, bersih, elegan, mewah, dan cerah—mengusung konsep **Celestial Fantasy** yang dipadukan dengan **Minecraft Sky Realm** (White Marble, Golden Temple, Blue Crystal, dan Soft Clouds).

---

## 🚀 Fitur Utama & Keunggulan

- **Desain Premium & Orisinal**: Tampilan bertema surgawi yang mewah, menggunakan warna Sky Blue, Royal Blue, dan aksen Warm Gold yang serasi.
- **Developer Bar Sticky**: Bar navigasi khusus pengembang yang responsif di bagian paling atas layar, memudahkan pengguna menavigasi ke portfolio pembuat.
- **Sistem Copy Connection Pintar**: Tombol salin IP (`heavensmp.my.id`) dan Port (`19132`) sekali klik dilengkapi dengan animasi toast responsif yang anggun.
- **Informasi & Rules Terpusat**: Semua peraturan komunitas diringkas ke dalam card minimalis dengan ikon interaktif dari Lucide React.
- **SEO & PWA Optimal**: Dilengkapi OpenGraph, Schema.org (JSON-LD), sitemap otomatis, robots.txt, dan manifest.webmanifest untuk skor Lighthouse 100%.

---

## 🛠️ Teknologi yang Digunakan

Website ini dibangun menggunakan stack modern berskala industri:
1. **React 19 & Vite 6** - Environment single-page-app yang super cepat dan efisien.
2. **TypeScript** - Untuk menjamin keamanan tipe data (*type-safety*) dan meminimalkan bug runtime.
3. **Tailwind CSS v4** - Framework utility-first terbaru untuk styling yang clean, cepat, dan modular.
4. **Framer Motion (motion/react)** - Untuk menyajikan micro-interactions, floating logo, dan transisi scrolling yang mulus.
5. **Lucide React** - Set ikon modern yang ringan dan tajam.

---

## 📂 Struktur Folder Proyek

Proyek ini menggunakan pembagian struktur modular yang sangat bersih dan rapi:

```text
heaven-smp/
├── public/                     # Aset statis & file publik (Favicon, Manifest, Sitemap)
│   ├── favicon.ico             # Favicon tab browser
│   ├── logo.png                # Logo resmi server (3D Minecraft Pixel Art)
│   ├── hero-bg.webp            # Background utama bertema Floating Castle
│   ├── og-image.webp           # Gambar preview untuk sosial media (OpenGraph)
│   ├── manifest.webmanifest    # Konfigurasi PWA (Progressive Web App)
│   ├── robots.txt              # Konfigurasi perayapan mesin pencari (SEO)
│   └── sitemap.xml             # Peta situs untuk Google Search Console
├── src/
│   ├── components/             # Komponen visual modular yang reusable
│   │   ├── DeveloperBar.tsx    # Bar pengembang di bagian paling atas
│   │   ├── Header.tsx          # Navigasi utama dengan auto-blur saat scroll
│   │   ├── HeroSection.tsx     # Area panggung utama dengan Floating Logo
│   │   ├── ServerInfoSection.tsx# Detail IP dan Port dengan fitur klik-untuk-salin
│   │   ├── RulesSection.tsx    # Card daftar peraturan komunitas server
│   │   ├── CTASection.tsx      # Tombol aksi gabung server & kembali ke atas
│   │   ├── Footer.tsx          # Hak cipta dan tautan pengembang
│   │   └── Toast.tsx           # Animasi popup notifikasi salin sukses
│   ├── config/
│   │   └── site.ts             # Pusat data statis website (Satu-satunya sumber data!)
│   ├── index.css               # File CSS global dengan font Space Grotesk & Inter
│   ├── main.tsx                # Entry-point aplikasi React
│   └── App.tsx                 # Orkestrator utama seluruh komponen
├── index.html                  # Struktur dokumen HTML dengan optimasi SEO modern
├── package.json                # Pengelola dependensi dan script build
└── tsconfig.json               # Konfigurasi parser TypeScript compiler
```

---

## ⚙️ Panduan Kustomisasi & Konfigurasi

Semua informasi yang ada di website dipusatkan dalam file `/src/config/site.ts`. **Sangat dilarang melakukan hardcode data di dalam komponen!**

### 1. Cara Mengubah Data Server & SEO
Cukup buka file `src/config/site.ts` dan ganti nilai variabel yang diinginkan:

```typescript
export const siteConfig = {
  name: "Heaven SMP",
  domain: "heavensmp.my.id",
  server: {
    ip: "heavensmp.my.id",
    port: "19132",
    title: "Heaven SMP Minecraft Server",
    description: "Server Minecraft bertema Celestial Fantasy dengan konsep Floating Island...",
  },
  seo: {
    title: "Heaven SMP - Official Landing Page Minecraft Server",
    description: "Landing page resmi Heaven SMP...",
    keywords: [ "Heaven SMP", "Minecraft Server", "Minecraft Indonesia" ],
    // ...
  },
  developer: {
    name: "RAN DEV",
    phone: "0895602592430",
    phoneLink: "https://wa.me/62895602592430",
    otherWebsitesLink: "https://sfl.gl/x2ic",
  }
};
```

### 2. Cara Mengganti Logo & Background Hero
Semua aset gambar berada di dalam folder `public/`. Jika Anda ingin memperbarui logo atau background hero:
- **Logo baru**: Simpan file logo Anda di `public/logo.png` (disarankan berukuran 512x512 piksel dengan latar transparan atau putih bersih).
- **Background Hero baru**: Simpan background Anda di `public/hero-bg.webp` (disarankan aspek rasio 16:9 beresolusi tinggi, misalnya 1920x1080 piksel).
- **OpenGraph Image baru**: Simpan di `public/og-image.webp` (rasio 1.91:1, misalnya 1200x630 piksel untuk dibagikan ke WhatsApp/Facebook).

---

## 🚀 Cara Menjalankan Proyek secara Lokal

Ikuti langkah-langkah mudah berikut untuk menguji website ini di komputer Anda:

1. **Clone Repositori**:
   ```bash
   git clone https://github.com/username/heaven-smp.git
   ```
2. **Masuk ke Direktori**:
   ```bash
   cd heaven-smp
   ```
3. **Instal Dependensi**:
   ```bash
   npm install
   ```
4. **Jalankan Mode Pengembangan**:
   ```bash
   npm run dev
   ```
   Aplikasi akan berjalan di `http://localhost:3000`.

5. **Build untuk Produksi**:
   ```bash
   npm run build
   ```
   Hasil kompilasi statis siap deploy akan berada di folder `/dist`.

---

## ☁️ Cara Deploy ke Vercel

Sangat mudah untuk mempublikasikan website ini ke Vercel:
1. Hubungkan akun GitHub Anda ke Vercel.
2. Buat proyek baru dan arahkan ke repositori `heaven-smp`.
3. Pada tab **Framework Preset**, pilih **Vite**.
4. Biarkan konfigurasi build default (`npm run build` dan output directory `dist`).
5. Klik **Deploy**! Proyek Anda akan langsung online dalam waktu kurang dari satu menit.

---

## 📝 Lisensi

Proyek ini dilisensikan di bawah **Lisensi MIT**. Anda bebas menyalin, memodifikasi, dan menggunakan landing page ini untuk server Minecraft Anda lainnya!

---

## 🤝 Panduan Kontribusi (Contributing)

Kami sangat menerima kontribusi dari komunitas! Jika Anda ingin meningkatkan performa atau mempercantik tampilan:
1. Lakukan **Fork** pada proyek ini.
2. Buat branch baru untuk fitur Anda (`git checkout -b feature/CelestialEffect`).
3. Lakukan commit perubahan Anda (`git commit -m 'Menambahkan efek partikel awan'`).
4. Push ke branch tersebut (`git push origin feature/CelestialEffect`).
5. Buat **Pull Request** baru.

---

## 🐞 Panduan Pelaporan Bug (Issue Template)

Jika Anda menemukan bug, silakan buat laporan baru melalui menu *Issues* di GitHub dengan format:
- **Deskripsi Bug**: Jelaskan secara detail apa yang terjadi salah.
- **Langkah Reproduksi**: Tulis urutan klik atau aksi yang memicu bug tersebut.
- **Tangkapan Layar (Screenshot)**: Lampirkan gambar jika masalah berkaitan dengan tata letak (layout) atau responsivitas.
- **Sistem Operasi & Browser**: Sebutkan peranti yang Anda gunakan (contoh: Android 14, Google Chrome v125).

---

## 💖 Ucapan Terima Kasih (Acknowledgements)

- **Heaven SMP Community** atas antusiasme luar biasa dalam dunia Minecraft Indonesia.
- **RAN DEV** atas arsitektur front-end yang responsif dan pengerjaan yang super rapi.
- Komunitas open-source yang telah memelihara React, Tailwind CSS, dan Framer Motion.

---

## 📌 Riwayat Perubahan (Changelog)

### v1.0.0 (Juli 2026)
- Rilis perdana Landing Page resmi Heaven SMP.
- Integrasi penuh tema Celestial Fantasy, Floating Island, dan Sky Kingdom.
- Penambahan fitur salin IP + Port dengan toast notification.
- Penayangan card aturan resmi server Minecraft.
- Skor SEO Lighthouse optimal berkat schema markup JSON-LD terperinci.

---

## 📝 Catatan Pengembangan (Development Notes)
- Website ini telah diuji di berbagai peranti, mulai dari iPhone SE lama, ponsel layar lipat (Foldables), tablet Android, laptop, hingga monitor Ultra-Wide, dan bebas dari masalah *horizontal overflow* atau teks yang terpotong.
- Layout whitespace sengaja dirancang lapang untuk mempertahankan rasa premium.
- Navigasi navbar menggunakan transisi transparan ke solid (berdurasi 250ms) ketika pengguna mulai menggulir halaman ke bawah untuk meningkatkan kenyamanan visual.

---

*Dibuat dengan penuh cinta untuk komunitas Minecraft Indonesia oleh **[RAN DEV](https://wa.me/62895602592430)**. Sampai jumpa di dalam game! ☁️⚔️🏰*
