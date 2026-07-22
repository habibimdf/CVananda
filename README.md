# Website Profil & Katalog Produk Usaha Agro-Bisnis

Website landing page dan katalog interaktif untuk produk turunan kelapa dan media tanam jamur, dibuat dengan HTML5, Tailwind CSS v4, dan JavaScript ESM.

---

## 📋 Prasyarat

Sebelum menjalankan proyek ini, pastikan sistem Anda telah memiliki:

- **Node.js** (Versi 18.x atau yang lebih baru)
- **npm** (Versi 9.x atau yang lebih baru) atau **Bun** / **Yarn** / **pnpm**

---

## 🚀 Panduan Instalasi & Jalankan

### 1. Clone atau Unduh Repositori
```bash
git clone <URL_REPOSITORY_ANDA>
cd <NAMA_FOLDER_PROYEK>
```

### 2. Instal Dependensi
Jalankan perintah berikut di terminal untuk menginstal semua paket yang dibutuhkan:

```bash
npm install
```

---

## 🛠️ Perintah Utama (Scripts)

### 1. Mode Pengembang (Development Mode)
Untuk menjalankan website dalam mode pengembang lokal:

```bash
npm run dev
```
Setelah dijalankan, buka browser dan akses `http://localhost:3000`.

### 2. Build untuk Produksi (Production Build)
Untuk melakukan kompilasi file aset untuk keperluan deployment/hosting:

```bash
npm run build
```
Hasil build akan berada di folder `dist/`.

### 3. Pratinjau Hasil Build (Preview Production)
Untuk menguji hasil build produksi secara lokal:

```bash
npm run preview
```

### 4. Cek Tipe / Linting
Untuk memeriksa kesalahan sintaks atau Tipe TypeScript:

```bash
npm run lint
```

---

## 🖼️ Cara Mengganti Gambar Website

Semua gambar tersimpan dengan rapi di dalam folder **`public/img/`** agar mudah diganti tanpa perlu mengubah struktur kode.

Daftar file gambar yang ada di folder `public/img/`:

- **`banner.jpg`**: Gambar banner/hero header utama
- **`logo.jpg`**: Logo usaha di bagian navbar dan footer
- **`profil.jpg`**: Foto profil tentang usaha kami
- **`media-jamur-tiram.jpg`**: Gambar produk Baglog/Media Jamur Tiram
- **`media-jamur-kuping.jpg`**: Gambar produk Baglog/Media Jamur Kuping
- **`jamur-tiram-krispi.jpg`**: Gambar olahan Jamur Tiram Krispi
- **`jamur-kuping-kering.jpg`**: Gambar olahan Jamur Kuping Kering
- **`kopra.jpg`**: Gambar produk Kopra
- **`carbon-active.jpg`**: Gambar produk Arang Aktif / Carbon Active
- **`cocopeat.jpg`**: Gambar produk Cocopeat
- **`coco-fiber.jpg`**: Gambar produk Coco Fiber
- **`katalog-left-accent.jpg`**: Gambar aksen lingkaran kiri bagian Katalog
- **`katalog-right-accent.jpg`**: Gambar aksen lingkaran kanan bagian Katalog

### Tips Mengganti Gambar:
1. Siapkan gambar baru Anda.
2. Namai gambar baru sesuai dengan nama file di atas (contoh: `banner.jpg`).
3. Timpa (*replace*) file lama di folder `public/img/` dengan file gambar baru Anda.
4. Refresh halaman browser Anda untuk melihat hasilnya.

---

## 🌐 Cara Hosting / Deploy Website

Sebelum melakukan hosting, buatlah file hasil kompilasi terlebih dahulu dengan menjalankan perintah:

```bash
npm run build
```
Perintah ini akan membuat folder **`dist/`** yang berisi seluruh file statis website yang sudah siap di-online-kan.

---

### Opsi 1: Netlify / Vercel (Gratis & Paling Praktis)

#### Cara A: Drag & Drop Folder `dist` (Tanpa GitHub)
1. Jalankan `npm run build` di komputer Anda.
2. Buka [Netlify Drop](https://app.netlify.com/drop) atau buat akun gratis di [Vercel](https://vercel.com).
3. Seret (drag and drop) folder **`dist`** hasil build ke area unggah di situs tersebut.
4. Website Anda langsung online dan mendapatkan URL/Domain gratis (misal: `nama-website.netlify.app` atau `nama-website.vercel.app`).

#### Cara B: Hubungkan dengan GitHub (Otomatis Deploy saat Update)
1. Push kode proyek ini ke repositori GitHub Anda.
2. Login ke **Netlify** atau **Vercel** dan pilih **Import / New Project from GitHub**.
3. Atur konfigurasi build:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Klik **Deploy**. Setiap kali Anda melakukan `git push`, website akan otomatis ter-update.

---

### Opsi 2: Shared Hosting / cPanel (Hosting Berbayar / Web Hosting Biasa)

Jika Anda memiliki hosting sendiri (seperti Niagahoster, DomaiNesia, Rumahweb, dsb.):

1. Jalankan `npm run build` di komputer Anda.
2. Masuk ke **cPanel** hosting Anda.
3. Buka **File Manager** dan masuk ke folder **`public_html`**.
4. Buka folder **`dist/`** di komputer Anda, lalu **Select All** seluruh isi di *dalam* folder `dist` (file `index.html`, folder `assets`, folder `img`, dsb.).
5. Buat file `.zip` dari isi folder `dist` tersebut, lalu unggah (upload) ke folder `public_html` di cPanel.
6. Ekstrak file `.zip` tersebut di dalam `public_html`.
7. Website Anda langsung dapat diakses menggunakan domain Anda sendiri.

---

### Opsi 3: GitHub Pages (Gratis)

1. Pastikan repositori GitHub Anda bersifat **Public**.
2. Di file `vite.config.ts`, sesuaikan `base` jika diperlukan (contoh: `base: '/nama-repo/'`).
3. Anda dapat menggunakan paket `gh-pages` atau fitur **GitHub Actions** bawaan untuk medeploy folder `dist`.

---

## 📁 Struktur Direktori Proyek

```
.
├── public/
│   └── img/                  # Semua file gambar produk & aset UI
├── index.html                # Tampilan utama website
├── main.js                   # Logika JavaScript interaktif & slider
├── index.css                 # Styling Tailwind CSS v4
├── package.json              # Dependensi & script proyek
├── tsconfig.json             # Konfigurasi TypeScript
└── vite.config.ts            # Konfigurasi Vite bundler
```
