import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateComicDto } from './dto/create-comic.dto';
import { UpdateComicDto } from './dto/update-comic.dto';

@Injectable()
export class ComicsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createComicDto: CreateComicDto) {
    const existing = await this.prisma.comic.findUnique({
      where: { title: createComicDto.title },
    });

    if (existing) {
      throw new ConflictException(
        `Komik dengan judul "${createComicDto.title}" sudah terdaftar`,
      );
    }

    return this.prisma.comic.create({
      data: {
        title: createComicDto.title,
        author: createComicDto.author,
        type: createComicDto.type,
        genres: createComicDto.genres,
        totalChapters: createComicDto.totalChapters,
        isCompleted: createComicDto.isCompleted ?? false,
        coverUrl:
          createComicDto.coverUrl ||
          'https://placehold.co/300x420/1e293b/38bdf8?text=KomikVerse',
      },
    });
  }

  async findAll() {
    return this.prisma.comic.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const comic = await this.prisma.comic.findUnique({
      where: { id },
    });

    if (!comic) {
      throw new NotFoundException(`Komik dengan ID ${id} tidak ditemukan`);
    }

    return comic;
  }

  async update(id: number, updateComicDto: UpdateComicDto) {
    await this.findOne(id);

    if (updateComicDto.title) {
      const duplicate = await this.prisma.comic.findFirst({
        where: {
          title: updateComicDto.title,
          NOT: { id },
        },
      });

      if (duplicate) {
        throw new ConflictException(
          `Komik dengan judul "${updateComicDto.title}" sudah terdaftar`,
        );
      }
    }

    return this.prisma.comic.update({
      where: { id },
      data: updateComicDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.comic.delete({
      where: { id },
    });

    return {
      message: `Komik dengan ID ${id} berhasil dihapus dari database`,
    };
  }
}