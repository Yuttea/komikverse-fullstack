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

## Cara Menjalankan Aplikasi
1. **Backend:**
   ```bash
   cd backend
   npm install
   npm run start:dev