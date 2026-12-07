# KomikVerse — Web Aplikasi Baca & Upload Manhwa/Manga Mandiri

## Deskripsi Proyek
KomikVerse adalah aplikasi web *fullstack* yang dibangun menggunakan arsitektur MVC dengan **NestJS** sebagai backend REST API dan **HTML/CSS/JavaScript** sebagai frontend. Pengguna dapat membaca katalog komik serta mengunggah karya mandiri (Manhwa, Manga, Webtoon, Indie), memperbarui jumlah chapter, dan menghapus data komik.

## Fitur Backend (NestJS MVC)
- **Entity & DTO Validation:** Validasi input menggunakan `class-validator` (`@IsString`, `@MinLength`, `@IsIn`, `@IsArray`, `@IsInt`, `@Min`, `@IsBoolean`, `@IsOptional`, `@IsDateString`) dan `ValidationPipe` global.
- **CRUD In-Memory Service:** Pengelolaan data `Comic` (`create`, `findAll`, `findOne`, `update`, `remove`) melalui Dependency Injection di `ComicsController`.
- **Exception Handling:** Penanganan `ConflictException` (HTTP 409) untuk mencegah duplikasi judul komik dan `NotFoundException` (HTTP 404) saat ID komik tidak ditemukan.

## Cara Menjalankan Aplikasi
1. **Backend:**
   ```bash
   cd backend
   npm install
   npm run start:dev