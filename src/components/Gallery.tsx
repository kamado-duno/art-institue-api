import type { ArtworkWithNote } from '../schemas/artwork.schema';
import { ArtworkCard } from './ArtworkCard';

interface GalleryProps {
  artworks: ArtworkWithNote[];
  onRemove: (artworkId: number) => void;
  onNoteChange: (artworkId: number, note: string) => void;
  darkMode: boolean;
}

export function Gallery({ artworks, onRemove, onNoteChange, darkMode }: GalleryProps) {
  if (artworks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 sm:py-32">
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 via-rose-400 to-purple-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
          <div className={`relative p-6 sm:p-8 ${darkMode ? 'bg-white/10' : 'bg-white/80'} backdrop-blur-sm rounded-3xl shadow-2xl`}>
            <svg className={`${darkMode ? 'text-gray-500' : 'text-gray-300'} mx-auto w-16 h-16 sm:w-20 sm:h-20`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>
        <h3 className={`text-2xl sm:text-3xl font-bold ${darkMode ? 'text-white' : 'text-white'} drop-shadow-lg mt-6 sm:mt-8 mb-2 sm:mb-3`}>
          Your Gallery is Empty
        </h3>
        <p className={`text-center max-w-md ${darkMode ? 'text-white/80' : 'text-white/90'} text-base sm:text-lg drop-shadow px-4`}>
          Start building your personal collection by searching and saving your favorite artworks
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-6 sm:mb-8">
        <div className="flex items-center gap-2 sm:gap-3">
          <h2 className={`text-3xl sm:text-4xl font-bold ${darkMode ? 'text-white' : 'text-white'} drop-shadow-lg`}>
            My Gallery
          </h2>
          <svg className={`${darkMode ? 'text-amber-400' : 'text-amber-400'} drop-shadow-lg w-6 h-6`} fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
          </svg>
        </div>
        <div className={`px-4 sm:px-5 py-2 sm:py-3 ${darkMode ? 'bg-white/20' : 'bg-white/80'} backdrop-blur-sm rounded-full font-bold ${darkMode ? 'text-white' : 'text-gray-800'} shadow-lg text-base sm:text-lg`}>
          {artworks.length} {artworks.length === 1 ? 'artwork' : 'artworks'}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {artworks.map((artwork) => (
          <ArtworkCard
            key={artwork.id}
            artwork={artwork}
            isInGallery
            note={artwork.note}
            onRemoveFromGallery={onRemove}
            onNoteChange={onNoteChange}
            darkMode={darkMode}
            showFullControls
          />
        ))}
      </div>
    </div>
  );
}
