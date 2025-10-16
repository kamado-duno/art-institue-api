import type { Artwork } from '../schemas/artwork.schema';
import { getImageUrl } from '../services/api.service';

interface ArtworkCardProps {
  artwork: Artwork;
  isInGallery?: boolean;
  onAddToGallery?: (artwork: Artwork) => void;
  onRemoveFromGallery?: (artworkId: number) => void;
  note?: string;
  onNoteChange?: (artworkId: number, note: string) => void;
  darkMode?: boolean;
  showFullControls?: boolean;
}

export function ArtworkCard({
  artwork,
  isInGallery = false,
  onAddToGallery,
  onRemoveFromGallery,
  note,
  onNoteChange,
  darkMode = false,
  showFullControls = false,
}: ArtworkCardProps) {
  const imageUrl = getImageUrl(artwork.image_id);

  return (
    <div className={`group ${darkMode ? 'bg-slate-800/90 border-slate-700/50' : 'bg-white/95 border-white/50'} backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden card-hover border`}>
      <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden relative">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={artwork.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <div className="text-center">
              <svg className="mx-auto mb-2 opacity-30 w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              <p className="text-sm">No Image Available</p>
            </div>
          </div>
        )}
        {!showFullControls && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        )}
      </div>

      <div className="p-4 sm:p-5">
        <h3 className={`font-bold text-lg sm:text-xl ${darkMode ? 'text-white' : 'text-gray-900'} mb-2 line-clamp-2 leading-tight`}>
          {artwork.title}
        </h3>
        <p className={`text-sm sm:text-base ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-3 font-medium`}>
          {artwork.artist_title || 'Unknown Artist'}
        </p>

        <div className="space-y-2 mb-4">
          {artwork.date_display && (
            <div className={`flex items-center gap-2 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              <svg className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
              </svg>
              <span>{artwork.date_display}</span>
            </div>
          )}

          {artwork.place_of_origin && (
            <div className={`flex items-center gap-2 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              <svg className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <span>{artwork.place_of_origin}</span>
            </div>
          )}
        </div>

        {showFullControls ? (
          <div className="space-y-3">
            <textarea
              value={note || ''}
              onChange={(e) => onNoteChange?.(artwork.id, e.target.value)}
              placeholder="Add your personal notes about this artwork..."
              maxLength={500}
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm border-2 ${darkMode ? 'border-slate-600 bg-slate-700/50 text-white' : 'border-gray-200 bg-gray-50 text-gray-900'} rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent resize-none transition-all`}
              rows={3}
            />
            <button
              onClick={() => onRemoveFromGallery?.(artwork.id)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl hover:from-red-600 hover:to-rose-600 transition-all duration-300 font-semibold shadow-md hover:shadow-lg shine text-sm sm:text-base"
            >
              <svg className="w-4 h-4 sm:w-[18px] sm:h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
              </svg>
              Remove from Gallery
            </button>
          </div>
        ) : (
          <button
            onClick={() => onAddToGallery?.(artwork)}
            disabled={isInGallery}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 font-semibold shadow-md hover:shadow-lg disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed shine text-sm sm:text-base"
          >
            <svg className="w-4 h-4 sm:w-[18px] sm:h-[18px]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            Add to Gallery
          </button>
        )}
      </div>
    </div>
  );
}

