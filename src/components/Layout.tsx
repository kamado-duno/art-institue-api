import { Link, useLocation } from "react-router-dom";

interface LayoutProps {
  children: React.ReactNode;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  galleryCount: number;
}

export function Layout({
  children,
  darkMode,
  setDarkMode,
  galleryCount,
}: LayoutProps) {
  const location = useLocation();

  return (
    <div
      className={`min-h-screen flex flex-col ${
        darkMode ? "dark-gradient" : "gradient-mesh"
      }`}
    >
      <div
        className={`absolute inset-0 ${
          darkMode ? "bg-black/20" : "bg-black/5"
        }`}
      ></div>

      <header
        className={`relative glass-effect border-b ${
          darkMode ? "border-white/10" : "border-white/20"
        } shadow-xl flex-shrink-0`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-3 sm:gap-4 hover:scale-105 transition-transform duration-300"
            >
              <div className="p-2 sm:p-2.5 bg-gradient-to-br from-amber-400 to-rose-500 rounded-xl shadow-lg">
                <svg
                  className="text-white w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm-1.56 13c-.4 0-.73-.32-.73-.73 0-.4.32-.73.73-.73h3.12c.4 0 .73.32.73.73 0 .4-.32.73-.73.73h-3.12zm3.12-3.46H9.44c-.4 0-.73-.32-.73-.73 0-.4.32-.73.73-.73h4.12c.4 0 .73.32.73.73 0 .4-.33.73-.73.73z" />
                </svg>
              </div>
              <div>
                <h1
                  className={`text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r ${
                    darkMode
                      ? "from-white via-gray-100 to-white"
                      : "from-gray-900 via-gray-800 to-gray-900"
                  } bg-clip-text text-transparent`}
                >
                  Art Institute Explorer
                </h1>
              </div>
            </Link>

            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                to="/"
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-xs sm:text-sm ${
                  location.pathname === "/"
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/40"
                    : darkMode
                    ? "bg-white/10 text-white hover:bg-white/20"
                    : "bg-white/60 text-gray-700 hover:bg-white hover:shadow-md"
                }`}
              >
                <svg
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                </svg>
                <span className="hidden sm:inline">Home</span>
              </Link>

              <Link
                to="/search"
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-xs sm:text-sm ${
                  location.pathname === "/search"
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/40"
                    : darkMode
                    ? "bg-white/10 text-white hover:bg-white/20"
                    : "bg-white/60 text-gray-700 hover:bg-white hover:shadow-md"
                }`}
              >
                <svg
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <span className="hidden sm:inline">Search</span>
              </Link>

              <Link
                to="/gallery"
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-xs sm:text-sm ${
                  location.pathname === "/gallery"
                    ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/40"
                    : darkMode
                    ? "bg-white/10 text-white hover:bg-white/20"
                    : "bg-white/60 text-gray-700 hover:bg-white hover:shadow-md"
                }`}
              >
                <svg
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <span className="hidden sm:inline">Gallery</span>
                {galleryCount > 0 && (
                  <span className="px-1.5 py-0.5 bg-white/30 rounded-full text-[10px] font-bold">
                    {galleryCount}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg font-semibold transition-all duration-300 ${
                  darkMode
                    ? "bg-amber-500/20 text-amber-400 hover:bg-amber-500/30"
                    : "bg-slate-700/20 text-slate-700 hover:bg-slate-700/30"
                }`}
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <svg
                    className="w-[18px] h-[18px]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z" />
                  </svg>
                ) : (
                  <svg
                    className="w-[18px] h-[18px]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M9 2c-1.05 0-2.05.16-3 .46 4.06 1.27 7 5.06 7 9.54 0 4.48-2.94 8.27-7 9.54.95.3 1.95.46 3 .46 5.52 0 10-4.48 10-10S14.52 2 9 2z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="relative flex-1 flex flex-col">{children}</main>

      <footer className="relative glass-effect flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p
            className={`text-center text-xs sm:text-sm ${
              darkMode ? "text-gray-300" : "text-gray-700"
            } font-medium`}
          >
            <p>© 2025 WBS Coding School | Hamdo | All Rights Reserved</p>{" "}
          </p>
        </div>
      </footer>
    </div>
  );
}
