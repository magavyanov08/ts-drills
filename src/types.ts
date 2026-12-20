export type Genre = 'fantasy' | 'sci-fi' | 'classic' | 'dystopia' | 'detective';

export interface Author {
  id: number;
  name: string;
}

export interface Book {
  id: number;
  title: string;
  author: Author;
  genre: Genre;
  year: number;
  rating: number | null;
  copiesAvailable: number;
}

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
}
