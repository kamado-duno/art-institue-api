import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout.tsx';
import { Home } from './pages/Home.tsx';
import { SearchPage } from './pages/SearchPage.tsx';
import { GalleryPage } from './pages/GalleryPage.tsx';
import type { Artwork, ArtworkWithNote } from './schemas/artwork.schema.ts';
import { loadGallery, addToGallery, removeFromGallery, updateNote } from './utils/storage.ts';

function App() {
  const [gallery, setGallery] = useState<ArtworkWithNote[]>([]);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    const stored = loadGallery();
    setGallery(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleAddToGallery = (artwork: Artwork) => {
    const updated = addToGallery(artwork);
    setGallery(updated);
  };

  const handleRemoveFromGallery = (artworkId: number) => {
    const updated = removeFromGallery(artworkId);
    setGallery(updated);
  };

  const handleNoteChange = (artworkId: number, note: string) => {
    const updated = updateNote(artworkId, note);
    setGallery(updated);
  };

  const galleryArtworkIds = new Set(gallery.map((artwork) => artwork.id));

  return (
    <BrowserRouter>
      <Layout darkMode={darkMode} setDarkMode={setDarkMode} galleryCount={gallery.length}>
        <Routes>
          <Route path="/" element={<Home darkMode={darkMode} />} />
          <Route
            path="/search"
            element={
              <SearchPage
                onAddToGallery={handleAddToGallery}
                galleryArtworkIds={galleryArtworkIds}
                darkMode={darkMode}
              />
            }
          />
          <Route
            path="/gallery"
            element={
              <GalleryPage
                artworks={gallery}
                onRemove={handleRemoveFromGallery}
                onNoteChange={handleNoteChange}
                darkMode={darkMode}
              />
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
