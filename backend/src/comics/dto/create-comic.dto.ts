import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class CreateComicDto {
  @IsString()
  @MinLength(3, { message: 'Judul komik minimal 3 karakter' })
  title: string;

  @IsString()
  @MinLength(2, { message: 'Nama kreator/author minimal 2 karakter' })
  author: string;

  @IsIn(['Manga', 'Manhwa', 'Webtoon', 'Indie'], {
    message: 'Tipe harus salah satu dari: Manga, Manhwa, Webtoon, Indie',
  })
  type: 'Manga' | 'Manhwa' | 'Webtoon' | 'Indie';

  @IsArray()
  @IsString({ each: true })
  genres: string[];

  @IsInt()
  @Min(1, { message: 'Jumlah chapter minimal 1' })
  totalChapters: number;

  @IsBoolean()
  isCompleted: boolean;

  @IsOptional()
  @IsString()
  coverUrl?: string;

  @IsOptional()
  @IsDateString({}, { message: 'Format tanggal harus YYYY-MM-DD' })
  createdAt?: string;
}