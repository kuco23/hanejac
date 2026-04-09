export interface ReviewMeta {
  title: string;
  slug: string;
  date: string;
  rating: number;
  image: string;
  excerpt: string;
  tags: string[];
  director: string;
  year: number;
  runtime?: number;
}
