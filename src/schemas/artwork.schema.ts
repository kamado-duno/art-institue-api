import { z } from 'zod';

export const ArtworkSchema = z.object({
  id: z.number(),
  title: z.string().default('Untitled'),
  artist_title: z.string().nullable().default('Unknown Artist'),
  image_id: z.string().nullable().default(null),
  date_display: z.string().nullable().default('Date unknown'),
  medium_display: z.string().nullable().default(''),
  place_of_origin: z.string().nullable().default(''),
});

export const NoteSchema = z.object({
  artworkId: z.number(),
  note: z.string().max(500).default(''),
});

export type Artwork = z.infer<typeof ArtworkSchema>;
export type Note = z.infer<typeof NoteSchema>;

export interface ArtworkWithNote extends Artwork {
  note?: string;
}
