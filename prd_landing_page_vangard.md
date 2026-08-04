# PRD — Landing Page Komunitas Vangard

## 1. Overview
Vangard adalah komunitas calisthenics di Banyumas yang saat ini memiliki aplikasi mobile (Flutter + Firebase) untuk panduan latihan, pelacakan lokasi spot latihan, progress tracking, dan interaksi komunitas. Namun komunitas belum memiliki representasi online yang profesional untuk menjangkau calon anggota baru, sponsor, atau publik yang penasaran dengan aktivitas Vangard.

Landing page ini bertujuan menjadi "wajah depan" digital dari komunitas Vangard: memperkenalkan siapa Vangard, apa yang mereka lakukan, di mana mereka berlatih, dan bagaimana cara bergabung — sekaligus mendorong pengunjung untuk mengunduh aplikasi Vangard atau bergabung ke komunitas (via WhatsApp/Instagram/form pendaftaran).

Target utamanya adalah halaman yang **clean, profesional, dan menarik secara visual**, merepresentasikan energi calisthenics (kuat, dinamis, komunitas) tanpa terlihat murahan atau generik.

## 2. Requirements
Persyaratan tingkat tinggi untuk landing page:
- **Aksesibilitas:** Halaman harus fully responsive — mobile-first, tetap optimal di tablet dan desktop.
- **Pengguna:** Publik umum (calon member, warga Banyumas, followers sosial media) — tidak perlu login.
- **Performa:** Landing page harus ringan dan cepat (target Lighthouse Performance ≥ 90), karena akan dibagikan lewat sosial media dan diakses dari koneksi mobile.
- **Konten Dinamis Minimal:** Sebagian konten (jadwal event, galeri spot, jumlah member) boleh statis di MVP, tanpa perlu CMS penuh.
- **Call-to-Action Jelas:** Setiap section relevan harus mengarahkan pengunjung ke aksi konkret (join komunitas, download app, lihat lokasi).
- **SEO Dasar:** Meta title/description, Open Graph image, dan struktur heading yang benar agar mudah ditemukan di pencarian lokal ("calisthenics Banyumas").
- **Branding Konsisten:** Visual selaras dengan identitas aplikasi Vangard (warna, tone, semangat calisthenics).

## 3. Core Features
Fitur/section kunci yang harus ada di versi pertama (MVP):

1.  **Hero Section**
    - Headline kuat + tagline komunitas Vangard.
    - CTA utama: "Gabung Komunitas" dan "Download Aplikasi".
    - Visual/foto komunitas latihan sebagai background atau gambar utama.
2.  **Tentang Vangard (About)**
    - Cerita singkat komunitas, visi-misi, dan nilai yang diusung.
    - Statistik singkat (jumlah member, jumlah spot latihan, jumlah event terlaksana).
3.  **Fitur Aplikasi (App Highlight)**
    - Ringkasan fitur aplikasi Vangard: panduan latihan, pelacakan lokasi spot, progress tracking, forum komunitas.
    - Mockup/screenshot aplikasi + tombol download (Play Store, dan App Store jika ada).
4.  **Spot Latihan (Nearby Spots Teaser)**
    - Preview beberapa lokasi calisthenics populer di Banyumas (kartu lokasi: nama, foto, fasilitas singkat).
    - CTA "Lihat semua spot di aplikasi".
5.  **Galeri & Testimoni**
    - Galeri foto kegiatan/latihan komunitas.
    - Testimoni singkat dari anggota (nama, foto, kutipan).
6.  **Jadwal & Event (opsional MVP)**
    - Daftar jadwal latihan rutin atau event komunitas terdekat.
7.  **Form Gabung Komunitas / Kontak**
    - Form sederhana (nama, WhatsApp/email, alasan/level) yang mengirim data ke Firestore atau redirect ke WhatsApp/Instagram komunitas.
8.  **Footer**
    - Link sosial media, kontak, dan navigasi cepat ke section lain.

## 4. User Flow
Alur sederhana pengunjung saat mengakses landing page:

1.  **Landing:** Pengunjung membuka halaman dari link sosial media/pencarian, disambut Hero Section dengan CTA jelas.
2.  **Eksplorasi:** Pengunjung scroll untuk mengenal Vangard lebih dalam — cerita komunitas, fitur aplikasi, dan spot latihan terdekat.
3.  **Validasi Sosial:** Pengunjung melihat galeri dan testimoni untuk memastikan komunitas ini aktif dan nyata.
4.  **Keputusan:**
    - Jika tertarik pakai aplikasi: klik tombol Download → diarahkan ke Play Store/App Store.
    - Jika ingin gabung komunitas langsung: isi form kontak atau klik CTA menuju WhatsApp/Instagram.
5.  **Konfirmasi:** Setelah submit form, pengunjung melihat pesan sukses dan diarahkan untuk follow sosial media atau join grup WhatsApp.

## 5. Architecture
Gambaran arsitektur landing page (statis dengan sedikit interaksi dinamis untuk form):

```mermaid
sequenceDiagram
    participant User as Pengunjung (Browser)
    participant UI as Frontend (Next.js, Static/SSG)
    participant API as API Route (Form Handler)
    participant DB as Firestore (shared dgn app Vangard)

    Note over User, DB: Proses Submit Form Gabung Komunitas

    User->>UI: Isi form (nama, kontak, level)
    UI->>API: Kirim Request (Submit Join Request)
    API->>DB: Validasi & Simpan Data ke collection "community_leads"
    DB-->>API: Konfirmasi Sukses
    API-->>UI: Kirim Status Sukses
    UI-->>User: Tampilkan Notifikasi "Terima kasih, tim kami akan menghubungi kamu"
    UI->>User: Tampilkan link WhatsApp/Instagram komunitas
```

## 6. Database Schema

Landing page sebagian besar statis (konten hardcode/CMS ringan), sehingga skema database hanya diperlukan untuk menangkap data lead dari form gabung komunitas — disimpan di Firestore yang sama dengan backend aplikasi Vangard.

```mermaid
erDiagram
    community_leads {
        string id PK
        string name
        string whatsapp_number
        string email
        string experience_level
        string message
        string source
        datetime created_at
    }
```

| Collection | Deskripsi |
|-------|-----------|
| **community_leads** | Menyimpan data pengunjung yang mengisi form "Gabung Komunitas" dari landing page, untuk ditindaklanjuti oleh admin/pengurus Vangard |

## 7. Design & Technical Constraints
Batasan teknis dan panduan desain yang harus dipatuhi:

1.  **High-Level Technology:**
    Landing page dibangun sebagai situs terpisah dari aplikasi mobile, menggunakan framework modern berbasis React (mis. Next.js) dengan rendering statis/SSG untuk performa maksimal. Form submission cukup memakai satu API route ringan yang menulis ke Firestore project Vangard yang sudah ada — tidak perlu backend baru.

2.  **Visual & Brand:**
    - Tone visual: bold, dinamis, dan "raw energy" khas calisthenics — kontras tinggi, foto/aksi nyata, bukan ilustrasi stok generik.
    - Warna dan identitas visual harus selaras dengan aplikasi mobile Vangard (gunakan palet warna yang sama).
    - Layout clean dengan whitespace cukup — hindari terlalu ramai/berantakan.

3.  **Typography Rules:**
    Sistem antarmuka (UI) wajib menggunakan konfigurasi font variable berikut untuk menjaga konsistensi visual:
    -   **Sans:** `Geist Mono, ui-monospace, monospace`
    -   **Serif:** `serif`
    -   **Mono:** `JetBrains Mono, monospace`

4.  **Responsiveness:**
    Wajib mobile-first, karena mayoritas traffic diperkirakan datang dari share link Instagram/WhatsApp yang dibuka di HP.
