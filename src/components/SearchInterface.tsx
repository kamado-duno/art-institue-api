import { useState } from 'react';
import type { Artwork } from '../schemas/artwork.schema';
import { searchArtworks } from '../services/api.service';
import { ArtworkCard } from './ArtworkCard';

interface SearchInterfaceProps {
  onAddToGallery: (artwork: Artwork) => void;
  galleryArtworkIds: Set<number>;
  darkMode: boolean;
}

export function SearchInterface({ onAddToGallery, galleryArtworkIds, darkMode }: SearchInterfaceProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!query.trim()) {
      return;
    }

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const artworks = await searchArtworks(query);
      setResults(artworks);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch artworks');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = ['Van Gogh', 'Monet', 'Picasso', 'Renaissance', 'Impressionism'];

  return (
    <div className="space-y-6 sm:space-y-8">
      {!hasSearched && (
        <div className="text-center mb-8 sm:mb-12">
          <div className={`inline-flex items-center gap-2 px-3 sm:px-4 py-2 ${darkMode ? 'bg-white/10' : 'bg-white/60'} backdrop-blur-sm rounded-full shadow-lg mb-4 sm:mb-6`}>
            <svg className="w-[18px] h-[18px] text-amber-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
            </svg>
            <span className={`text-xs sm:text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-700'}`}>Explore thousands of masterpieces</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
        <div className="relative group">
          <div className={`absolute -inset-1 bg-gradient-to-r ${darkMode ? 'from-emerald-600 via-teal-600 to-cyan-600' : 'from-blue-600 via-purple-600 to-rose-600'} rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-300`}></div>
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search artworks, artists..."
              className={`w-full px-4 sm:px-6 py-3 sm:py-5 pl-11 sm:pl-14 text-base sm:text-lg ${darkMode ? 'bg-slate-800 text-white border-slate-600' : 'bg-white text-gray-900 border-white/50'} border-2 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent shadow-xl transition-all`}
            />
            <svg className={`absolute left-3 sm:left-5 top-1/2 transform -translate-y-1/2 ${darkMode ? 'text-gray-400' : 'text-gray-400'} w-5 h-5`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {!hasSearched && (
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setQuery(suggestion)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 ${darkMode ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-white/70 hover:bg-white text-gray-700'} rounded-full text-xs sm:text-sm font-medium transition-all hover:shadow-md`}
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="mt-4 sm:mt-6 w-full px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-semibold text-base rounded-lg shadow-md hover:shadow-lg"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2 text-white">
              <svg className="animate-spin w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Searching...</span>
            </span>
          ) : (
            <span className="text-white">Search Artworks</span>
          )}
        </button>
      </form>

      {error && (
        <div className={`max-w-3xl mx-auto p-4 sm:p-5 ${darkMode ? 'bg-red-900/20 border-red-500/30 text-red-300' : 'bg-red-50 border-red-200 text-red-700'} border-2 rounded-2xl shadow-lg text-sm sm:text-base`}>
          <p className="font-semibold">Error: {error}</p>
        </div>
      )}

      {hasSearched && !loading && results.length === 0 && !error && (
        <div className={`max-w-3xl mx-auto p-8 sm:p-12 text-center ${darkMode ? 'bg-white/10' : 'bg-white/70'} backdrop-blur-sm rounded-2xl shadow-lg`}>
          <svg className={`mx-auto mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-400'} w-10 h-10`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} text-lg font-medium`}>
            No artworks found for "{query}"
          </p>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'} text-sm mt-2`}>Try different keywords or explore our suggestions</p>
        </div>
      )}

      {results.length > 0 && (
        <div className="animate-fadeIn">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-6 sm:mb-8">
            <h2 className={`text-2xl sm:text-3xl font-bold ${darkMode ? 'text-white' : 'text-white'} drop-shadow-lg`}>
              Search Results
            </h2>
            <span className={`px-3 sm:px-4 py-1.5 sm:py-2 ${darkMode ? 'bg-white/20' : 'bg-white/80'} backdrop-blur-sm rounded-full font-bold ${darkMode ? 'text-white' : 'text-gray-800'} shadow-md text-sm sm:text-base`}>
              {results.length} artworks
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {results.map((artwork) => (
              <ArtworkCard
                key={artwork.id}
                artwork={artwork}
                isInGallery={galleryArtworkIds.has(artwork.id)}
                onAddToGallery={onAddToGallery}
                darkMode={darkMode}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
