import { Link } from 'react-router-dom';

interface HomeProps {
  darkMode: boolean;
}

export function Home({ darkMode }: HomeProps) {
  return (
    <div className="relative flex-1 flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="text-center space-y-6 sm:space-y-8">
        <div className="flex justify-center">
          <div className="p-3 sm:p-5 bg-gradient-to-br from-amber-400 via-rose-500 to-pink-500 rounded-3xl shadow-2xl animate-pulse">
            <svg className="text-white w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm-1.56 13c-.4 0-.73-.32-.73-.73 0-.4.32-.73.73-.73h3.12c.4 0 .73.32.73.73 0 .4-.32.73-.73.73h-3.12zm3.12-3.46H9.44c-.4 0-.73-.32-.73-.73 0-.4.32-.73.73-.73h4.12c.4 0 .73.32.73.73 0 .4-.33.73-.73.73z"/>
            </svg>
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4">
          <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'} leading-tight`}>
            Art Institute Explorer
          </h1>

          <p className={`text-base sm:text-lg lg:text-xl ${darkMode ? 'text-gray-300' : 'text-gray-700'} max-w-3xl mx-auto font-medium leading-relaxed`}>
            Discover and explore thousands of artworks from the Art Institute of Chicago.
            Search, save your favorites, and build your personal collection.
          </p>
        </div>

        <div className="pt-3 sm:pt-4 space-y-3 sm:flex sm:space-y-0 sm:space-x-4 sm:justify-center">
          <Link
            to="/search"
            className="block w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 font-bold text-base sm:text-lg shadow-xl hover:shadow-emerald-500/50 hover:scale-105"
          >
            Start Exploring
          </Link>

          <Link
            to="/gallery"
            className={`block w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 ${darkMode ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-white/80 hover:bg-white text-gray-900'} rounded-xl transition-all duration-300 font-bold text-base sm:text-lg shadow-xl hover:scale-105 backdrop-blur-xl`}
          >
            View Gallery
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto pt-6 sm:pt-8">
          <div className={`${darkMode ? 'bg-white/5' : 'bg-white/80'} backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-xl hover:scale-105 transition-transform duration-300`}>
            <div className="flex justify-center mb-3">
              <div className="p-2.5 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl">
                <svg className="text-white w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            <h3 className={`text-lg sm:text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Search Artworks
            </h3>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
              Browse through thousands of masterpieces with powerful search capabilities
            </p>
          </div>

          <div className={`${darkMode ? 'bg-white/5' : 'bg-white/80'} backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-xl hover:scale-105 transition-transform duration-300`}>
            <div className="flex justify-center mb-3">
              <div className="p-2.5 bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl">
                <svg className="text-white w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
            </div>
            <h3 className={`text-lg sm:text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Save Favorites
            </h3>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
              Create your personal gallery and add notes to your favorite pieces
            </p>
          </div>

          <div className={`${darkMode ? 'bg-white/5' : 'bg-white/80'} backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-xl hover:scale-105 transition-transform duration-300`}>
            <div className="flex justify-center mb-3">
              <div className="p-2.5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl">
                <svg className="text-white w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
              </div>
            </div>
            <h3 className={`text-lg sm:text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Explore Art
            </h3>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
              Discover detailed information about each artwork and its history
            </p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
