import { z } from 'zod';
import type { Artwork } from '../schemas/artwork.schema.ts';
import { ArtworkSchema } from '../schemas/artwork.schema.ts';

const API_BASE_URL = 'https://api.artic.edu/api/v1';

const SearchResponseSchema = z.object({
  data: z.array(ArtworkSchema),
  pagination: z.object({
    total: z.number(),
    limit: z.number(),
    offset: z.number(),
    total_pages: z.number(),
    current_page: z.number(),
  }),
});

export async function searchArtworks(query: string, page: number = 1): Promise<Artwork[]> {
  try {
    const fields = 'id,title,artist_title,image_id,date_display,medium_display,place_of_origin';
    const limit = 12;
    const url = `${API_BASE_URL}/artworks/search?q=${encodeURIComponent(query)}&fields=${fields}&limit=${limit}&page=${page}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    const json = await response.json();
    const validated = SearchResponseSchema.parse(json);

    return validated.data;
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Data validation failed:', error.issues);
      throw new Error('Invalid data received from API');
    }
    throw error;
  }
}

export function getImageUrl(imageId: string | null, size: 'thumbnail' | 'medium' | 'full' = 'medium'): string | null {
  if (!imageId) return null;

  const sizeMap = {
    thumbnail: '200',
    medium: '843',
    full: '1686',
  };

  return `https://www.artic.edu/iiif/2/${imageId}/full/${sizeMap[size]},/0/default.jpg`;
}
