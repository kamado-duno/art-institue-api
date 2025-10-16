import { Gallery } from '../components/Gallery.tsx';
import type { ArtworkWithNote } from '../schemas/artwork.schema';
interface GalleryPageProps {
  artworks: ArtworkWithNote[];
  onRemove: (artworkId: number) => void;
  onNoteChange: (artworkId: number, note: string) => void;
  darkMode: boolean;
}

export function GalleryPage({ artworks, onRemove, onNoteChange, darkMode }: GalleryPageProps) {
  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Gallery
        artworks={artworks}
        onRemove={onRemove}
        onNoteChange={onNoteChange}
        darkMode={darkMode}
      />
    </div>
  );
}
