import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateComicDto } from './dto/create-comic.dto';
import { UpdateComicDto } from './dto/update-comic.dto';
import { Comic } from './entities/comic.entity';

@Injectable()
export class ComicsService {
  private comics: Comic[] = [
    {
      id: 1,
      title: 'Solo Leveling: Side Stories',
      author: 'Chugong / Studio Redice',
      type: 'Manhwa',
      genres: ['Action', 'Fantasy'],
      totalChapters: 179,
      isCompleted: true,
      coverUrl: 'https://placehold.co/300x420/1e293b/38bdf8?text=Solo+Leveling',
      createdAt: '2026-01-15',
    },
    {
      id: 2,
      title: 'Catatan Anak Kos Purwokerto',
      author: 'Yuttea Studio',
      type: 'Indie',
      genres: ['Comedy', 'Slice of Life'],
      totalChapters: 12,
      isCompleted: false,
      coverUrl: 'https://placehold.co/300x420/31102f/f472b6?text=Anak+Kos+PWT',
      createdAt: '2026-11-20',
    },
  ];
  private nextId = 3;

  create(createComicDto: CreateComicDto): Comic {
    const isDuplicate = this.comics.some(
      (c) => c.title.toLowerCase() === createComicDto.title.toLowerCase(),
    );
    if (isDuplicate) {
      throw new ConflictException(
        `Komik dengan judul "${createComicDto.title}" sudah ada di katalog!`,
      );
    }

    const newComic: Comic = {
      id: this.nextId++,
      ...createComicDto,
      coverUrl:
        createComicDto.coverUrl?.trim() ||
        `https://placehold.co/300x420/0f172a/e2e8f0?text=${encodeURIComponent(createComicDto.title)}`,
      createdAt:
        createComicDto.createdAt ?? new Date().toISOString().split('T')[0],
    };

    this.comics.push(newComic);
    return newComic;
  }

  findAll(): Comic[] {
    return this.comics;
  }

  findOne(id: number): Comic {
    const comic = this.comics.find((c) => c.id === id);
    if (!comic) {
      throw new NotFoundException(`Komik dengan ID #${id} tidak ditemukan.`);
    }
    return comic;
  }

  update(id: number, updateComicDto: UpdateComicDto): Comic {
    const index = this.comics.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(`Komik dengan ID #${id} tidak ditemukan.`);
    }

    if (updateComicDto.title) {
      const isDuplicate = this.comics.some(
        (c) =>
          c.id !== id &&
          c.title.toLowerCase() === updateComicDto.title!.toLowerCase(),
      );
      if (isDuplicate) {
        throw new ConflictException(
          `Judul "${updateComicDto.title}" sudah dipakai komik lain.`,
        );
      }
    }

    this.comics[index] = {
      ...this.comics[index],
      ...updateComicDto,
    };
    return this.comics[index];
  }

  remove(id: number): { message: string; deleted: Comic } {
    const index = this.comics.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(`Komik dengan ID #${id} tidak ditemukan.`);
    }

    const [deleted] = this.comics.splice(index, 1);
    return {
      message: `Komik "${deleted.title}" berhasil dihapus.`,
      deleted,
    };
  }
}