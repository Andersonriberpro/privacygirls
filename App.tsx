import React, { useState, useEffect } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ContentRow from './components/ContentRow';
import Modal from './components/Modal';
import GalleryView from './components/GalleryView';
import { CATEGORIES } from './constants';
import { MediaItem, ContentType } from './types';

const App: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [contextList, setContextList] = useState<MediaItem[]>([]);
  const [galleryState, setGalleryState] = useState<{ isOpen: boolean; title: string; items: MediaItem[] }>({
    isOpen: false,
    title: '',
    items: []
  });

  // State for Recently Viewed Items (History)
  const [recentlyViewed, setRecentlyViewed] = useState<MediaItem[]>(() => {
    try {
      const saved = localStorage.getItem('privacygirls_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to load history", e);
      return [];
    }
  });

  // Persist history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('privacygirls_history', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const addToHistory = (item: MediaItem) => {
    setRecentlyViewed(prev => {
      // Remove duplicates if the item already exists
      const filtered = prev.filter(i => i.id !== item.id);
      // Add new item to the front and limit to 10 items
      return [item, ...filtered].slice(0, 10);
    });
  };

  // Open the Player/Detail Modal with context
  const handleOpenModal = (item: MediaItem, context: MediaItem[]) => {
    setSelectedItem(item);
    setContextList(context);
    addToHistory(item); // Add to recently viewed history
    document.body.style.overflow = 'hidden'; 
  };

  // Close the Player/Detail Modal
  const handleCloseModal = () => {
    setSelectedItem(null);
    setContextList([]);
    // Only re-enable scrolling if the gallery view is NOT open
    if (!galleryState.isOpen) {
      document.body.style.overflow = 'auto';
    }
  };

  // Navigation Handlers
  const handleNext = () => {
    if (!selectedItem || contextList.length === 0) return;
    const currentIndex = contextList.findIndex(i => i.id === selectedItem.id);
    if (currentIndex < contextList.length - 1) {
      const nextItem = contextList[currentIndex + 1];
      setSelectedItem(nextItem);
      addToHistory(nextItem); // Also update history when navigating next
    }
  };

  const handlePrev = () => {
    if (!selectedItem || contextList.length === 0) return;
    const currentIndex = contextList.findIndex(i => i.id === selectedItem.id);
    if (currentIndex > 0) {
      const prevItem = contextList[currentIndex - 1];
      setSelectedItem(prevItem);
      addToHistory(prevItem); // Also update history when navigating prev
    }
  };

  const currentIndex = selectedItem && contextList.length > 0 ? contextList.findIndex(i => i.id === selectedItem.id) : -1;
  const hasNext = currentIndex !== -1 && currentIndex < contextList.length - 1;
  const hasPrev = currentIndex !== -1 && currentIndex > 0;

  // Open the Full Gallery View
  const openGallery = (type: ContentType) => {
    // Collect all items of the specific type from all categories
    const allItems = CATEGORIES.flatMap(cat => cat.items).filter(item => item.type === type);
    
    // Deduplicate items just in case
    const uniqueItems = Array.from(new Map(allItems.map(item => [item.id, item])).values());
    
    const title = type === ContentType.VIDEO ? 'Todos os Vídeos' : 'Galeria de Fotos';

    setGalleryState({
      isOpen: true,
      title,
      items: uniqueItems
    });
    document.body.style.overflow = 'hidden';
  };

  // Close the Full Gallery View
  const closeGallery = () => {
    setGalleryState(prev => ({ ...prev, isOpen: false }));
    if (!selectedItem) {
      document.body.style.overflow = 'auto';
    }
  };

  return (
    <Router>
      <div className="min-h-screen bg-brand-black text-white selection:bg-brand-pink selection:text-white pb-20">
        <Navbar />
        
        <main>
          <Hero 
            onWatchClick={() => openGallery(ContentType.VIDEO)} 
            onPhotosClick={() => openGallery(ContentType.PHOTO)} 
          />
          
          {/* Increased top padding (pt-32 on mobile) to ensure Hero buttons don't overlap */}
          <div className="relative z-10 space-y-8 md:space-y-12 pt-32 md:pt-20">
            {CATEGORIES.map((category) => (
              <ContentRow 
                key={category.id}
                id={`category-${category.id}`}
                title={category.title} 
                items={category.items} 
                onSelect={handleOpenModal} 
              />
            ))}

            {/* Dynamic Recently Viewed Section */}
            {recentlyViewed.length > 0 && (
              <ContentRow 
                id="recently-viewed"
                title="Visto Recentemente" 
                items={recentlyViewed} 
                onSelect={handleOpenModal} 
              />
            )}
          </div>
        </main>

        <footer className="mt-20 py-8 px-12 border-t border-gray-800 text-gray-500 text-sm text-center">
            <p>PrivacyGirls &copy; 2025</p>
        </footer>

        {/* Full Screen Gallery Overlay */}
        {galleryState.isOpen && (
          <GalleryView 
            title={galleryState.title}
            items={galleryState.items}
            onClose={closeGallery}
            onSelect={handleOpenModal}
          />
        )}

        {/* Player/Detail Modal */}
        {selectedItem && (
          <Modal 
            item={selectedItem} 
            onClose={handleCloseModal}
            onNext={handleNext}
            onPrev={handlePrev}
            hasNext={hasNext}
            hasPrev={hasPrev}
            currentIndex={currentIndex}
            totalItems={contextList.length}
          />
        )}
      </div>
    </Router>
  );
};

export default App;