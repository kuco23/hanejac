import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'fs';
import { globSync } from 'glob';
import matter from 'gray-matter';
import { basename, join } from 'path';

const CONTENT_DIR = 'content/reviews';
const OUTPUT_INDEX = 'public/reviews-index.json';
const OUTPUT_REVIEWS = 'public/reviews';

interface ReviewMeta {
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

const requiredFields = ['title', 'slug', 'date', 'rating', 'image', 'excerpt', 'tags', 'director', 'year'] as const;

function main() {
  const files = globSync(join(CONTENT_DIR, '*.md'));

  if (files.length === 0) {
    console.warn('No review files found in', CONTENT_DIR);
    writeFileSync(OUTPUT_INDEX, '[]');
    return;
  }

  mkdirSync(OUTPUT_REVIEWS, { recursive: true });

  const reviews: ReviewMeta[] = [];
  let skipped = 0;

  for (const file of files) {
    const raw = readFileSync(file, 'utf-8');
    const { data } = matter(raw);

    const missing = requiredFields.filter((f) => !(f in data));
    if (missing.length > 0) {
      console.warn(`Skipping ${basename(file)}: missing fields: ${missing.join(', ')}`);
      skipped++;
      continue;
    }

    const meta: ReviewMeta = {
      title: data.title,
      slug: data.slug,
      date: data.date,
      rating: data.rating,
      image: data.image,
      excerpt: data.excerpt,
      tags: data.tags,
      director: data.director,
      year: data.year,
      ...(data.runtime != null && { runtime: data.runtime }),
    };

    reviews.push(meta);

    // Copy the markdown file to public/reviews/ for runtime fetching
    copyFileSync(file, join(OUTPUT_REVIEWS, basename(file)));
  }

  // Sort by date descending
  reviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  writeFileSync(OUTPUT_INDEX, JSON.stringify(reviews, null, 2));

  console.log(`Generated index with ${reviews.length} reviews (${skipped} skipped)`);
}

main();
