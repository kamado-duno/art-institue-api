import { SearchInterface } from '../components/SearchInterface.tsx';
import type { Artwork } from '../schemas/artwork.schema';

interface SearchPageProps {
  onAddToGallery: (artwork: Artwork) => void;
  galleryArtworkIds: Set<number>;
  darkMode: boolean;
}

export function SearchPage({ onAddToGallery, galleryArtworkIds, darkMode }: SearchPageProps) {
  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SearchInterface
        onAddToGallery={onAddToGallery}
        galleryArtworkIds={galleryArtworkIds}
        darkMode={darkMode}
      />
    </div>
  );
}
