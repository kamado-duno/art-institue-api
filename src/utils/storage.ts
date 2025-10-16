import { z } from 'zod';
import type { ArtworkWithNote } from '../schemas/artwork.schema.ts';
import { ArtworkSchema } from '../schemas/artwork.schema.ts';
const STORAGE_KEY = 'art_gallery';

const StorageSchema = z.array(
  ArtworkSchema.extend({
    note: z.string().optional(),
  })
);

export function loadGallery(): ArtworkWithNote[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored);
    const validated = StorageSchema.parse(parsed);
    return validated;
  } catch (error) {
    console.error('Failed to load gallery from localStorage:', error);
    return [];
  }
}

export function saveGallery(artworks: ArtworkWithNote[]): void {
  try {
    const validated = StorageSchema.parse(artworks);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(validated));
  } catch (error) {
    console.error('Failed to save gallery to localStorage:', error);
    throw new Error('Failed to save gallery');
  }
}

export function addToGallery(artwork: ArtworkWithNote): ArtworkWithNote[] {
  const gallery = loadGallery();

  if (gallery.some((item) => item.id === artwork.id)) {
    return gallery;
  }

  const updated = [...gallery, { ...artwork, note: '' }];
  saveGallery(updated);
  return updated;
}

export function removeFromGallery(artworkId: number): ArtworkWithNote[] {
  const gallery = loadGallery();
  const updated = gallery.filter((item) => item.id !== artworkId);
  saveGallery(updated);
  return updated;
}

export function updateNote(artworkId: number, note: string): ArtworkWithNote[] {
  const gallery = loadGallery();
  const updated = gallery.map((item) =>
    item.id === artworkId ? { ...item, note } : item
  );
  saveGallery(updated);
  return updated;
}
