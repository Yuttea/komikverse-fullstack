export class Comic {
  id: number;
  title: string;
  author: string;
  type: 'Manga' | 'Manhwa' | 'Webtoon' | 'Indie';
  genres: string[];
  totalChapters: number;
  isCompleted: boolean;
  coverUrl: string;
  createdAt: string;
}