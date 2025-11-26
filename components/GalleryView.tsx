import React from 'react';
import { MediaItem, ContentType } from '../types';
import { XMarkIcon, PlayIcon, CameraIcon } from './Icons';

interface GalleryViewProps {
  title: string;
  items: MediaItem[];
  onClose: () => void;
  onSelect: (item: MediaItem, context: MediaItem[]) => void;
}

const GalleryView: React.FC<GalleryViewProps> = ({ title, items, onClose, onSelect }) => {
  return (
    <div className="fixed inset-0 z-[100] bg-brand-black/95 backdrop-blur-md overflow-y-auto">
      <div className="min-h-screen px-4 md:px-12 py-8">
        
        {/* Header */}
        <div className="sticky top-0 z-20 flex justify-between items-center py-6 mb-4 bg-brand-black/95 border-b border-gray-800">
            <h2 className="text-2xl md:text-4xl font-bold text-brand-pink tracking-tight">{title}</h2>
            <button 
              onClick={onClose} 
              className="p-2 bg-gray-800 hover:bg-brand-pink rounded-full transition-colors duration-300 group cursor-pointer"
            >
                <XMarkIcon className="w-6 h-6 md:w-8 md:h-8 text-white group-hover:rotate-90 transition-transform" />
            </button>
        </div>
        
        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 pb-20">
            {items.map(item => (
                <div 
                    key={item.id} 
                    className="group relative aspect-video bg-gray-900 rounded-lg overflow-hidden cursor-pointer border border-transparent hover:border-brand-pink transition-all duration-300 hover:shadow-lg hover:shadow-brand-pink/20"
                    onClick={() => onSelect(item, items)}
                >
                    <img 
                      src={item.thumbnailUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out" 
                    />
                    
                    {/* Overlay Icon */}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 backdrop-blur-[2px]">
                         {item.type === ContentType.VIDEO ? (
                            <PlayIcon className="w-12 h-12 text-brand-pink drop-shadow-lg scale-75 group-hover:scale-100 transition-transform" />
                         ) : (
                            <CameraIcon className="w-12 h-12 text-brand-pink drop-shadow-lg scale-75 group-hover:scale-100 transition-transform" />
                         )}
                    </div>

                    {/* Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black via-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-white text-sm font-semibold truncate">{item.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          {item.isNew && <span className="text-[10px] bg-brand-neon px-1.5 py-0.5 rounded text-white font-bold">NOVO</span>}
                          {item.duration && <span className="text-[10px] text-gray-300">{Math.floor(item.duration / 60)} min</span>}
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryView;