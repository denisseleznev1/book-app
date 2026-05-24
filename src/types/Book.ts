export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  year?: number;
  description?: string;
  genres?: string[];
}
