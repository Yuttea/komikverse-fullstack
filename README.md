# KomikVerse — Web Aplikasi Baca & Upload Manhwa/Manga Mandiri

## Deskripsi Proyek
KomikVerse adalah aplikasi web *fullstack* yang dibangun menggunakan arsitektur MVC dengan **NestJS** sebagai backend REST API dan **HTML/CSS/JavaScript** sebagai frontend. Pengguna dapat membaca katalog komik serta mengunggah karya mandiri (Manhwa, Manga, Webtoon, Indie), memperbarui jumlah chapter, dan menghapus data komik.

## Fitur Backend (NestJS MVC)
- **Entity & DTO Validation:** Validasi input menggunakan `class-validator` (`@IsString`, `@MinLength`, `@IsIn`, `@IsArray`, `@IsInt`, `@Min`, `@IsBoolean`, `@IsOptional`, `@IsDateString`) dan `ValidationPipe` global.
- **CRUD In-Memory Service:** Pengelolaan data `Comic` (`create`, `findAll`, `findOne`, `update`, `remove`) melalui Dependency Injection di `ComicsController`.
- **Exception Handling:** Penanganan `ConflictException` (HTTP 409) untuk mencegah duplikasi judul komik dan `NotFoundException` (HTTP 404) saat ID komik tidak ditemukan.

---

### 1. Pembuatan Database PostgreSQL (`komikverse_db`)
![Database PostgreSQL](docs/screenshots/bab10-01-database.jpeg)

### 2. Migrasi Awal Prisma (`npx prisma migrate dev`)
![Prisma Migrate](docs/screenshots/bab10-02-migrate.jpeg)

### 3. Verifikasi Tabel `Comic` di Prisma Studio
![Prisma Studio](docs/screenshots/bab10-03-prisma-studio.jpeg)

### 4. Uji Operasi CRUD Terhubung ke PostgreSQL
![CRUD PostgreSQL](docs/screenshots/bab10-04-crud-postgres.jpeg)

### 5. Uji Persistence Data Setelah Restart Server
![Persistence Restart](docs/screenshots/bab10-05-persistence-restart.jpeg)

### 6. Tampilan Antarmuka Desktop
![Tampilan Desktop](docs/screenshots/bab10-06-desktop.jpeg)

### 7. Tampilan Antarmuka Mobile (Responsive)
![Tampilan Mobile](docs/screenshots/bab10-07-mobile.jpeg)

## Bab 11 — JWT Authentication, Keamanan Dasar & Integrasi Frontend React

### Fitur Keamanan & Autentikasi
- **User Model & Password Hashing (`bcrypt`):** Penyimpanan akun pengguna di PostgreSQL melalui Prisma ORM dengan hashing password (`salt rounds = 10`).
- **JWT Authentication (`@nestjs/jwt` & `Passport`):**
  - `POST /auth/register`: Registrasi pengguna baru.
  - `POST /auth/login`: Validasi kredensial dan penerbitan `accessToken` JWT.
  - `JwtAuthGuard`: Proteksi endpoint privat (`POST /comics`, `PATCH /comics/:id`, `DELETE /comics/:id`) sehingga hanya dapat diakses menggunakan header `Authorization: Bearer <token>`.
- **HTTP Security Headers (`Helmet`):** Menambahkan header proteksi standar (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, dll.).
- **Rate Limiting (`@nestjs/throttler`):** Pembatasan percobaan login (`5 request / 60 detik` pada `/auth/login`) untuk mitigasi serangan *brute-force*.
- **Frontend React (Vite):** Antarmuka interaktif untuk Register, Login, manajemen token JWT di `localStorage`, pengiriman header `Bearer Token`, dan operasi CRUD Komik.

### Bukti Pengujian Bab 11 (`docs/screenshots/`)
1. `bab11-01-401-unauthorized.jpeg` — Akses endpoint privat tanpa token menghasilkan `401 Unauthorized`.
2. `bab11-02-login-accesstoken.jpeg` — Response `POST /auth/login` mengembalikan `accessToken` JWT.
3. `bab11-03-bearer-header.jpeg` — Request ke endpoint privat menyertakan header `Authorization: Bearer <token>`.
4. `bab11-04-users-hashed.jpeg` — Tabel `User` di Prisma Studio menampilkan password ter-hash (`$2b$10$...`).
5. `bab11-05-ratelimit-helmet.jpeg` — Pembatasan brute-force login (`429 Too Many Requests`) beserta header keamanan `Helmet`.

## Cara Menjalankan Aplikasi
1. **Backend:**
   ```bash
   cd backend
   npm install
   npm run start:dev