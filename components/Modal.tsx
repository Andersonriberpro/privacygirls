import React, { useState, useEffect } from 'react';
import { MediaItem, ContentType } from '../types';
import { XMarkIcon, PlayIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface ModalProps {
  item: MediaItem;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  hasNext?: boolean;
  hasPrev?: boolean;
  currentIndex?: number;
  totalItems?: number;
}

const Modal: React.FC<ModalProps> = ({ 
  item, 
  onClose, 
  onNext, 
  onPrev, 
  hasNext, 
  hasPrev,
  currentIndex = 0,
  totalItems = 0
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Reset state when item changes
  useEffect(() => {
    setIsPlaying(false);
  }, [item]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && hasNext && onNext) {
        onNext();
      } else if (e.key === 'ArrowLeft' && hasPrev && onPrev) {
        onPrev();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasNext, hasPrev, onNext, onPrev, onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-brand-gray rounded-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-black/50 rounded-full p-2 hover:bg-brand-pink transition"
        >
          <XMarkIcon className="w-6 h-6 text-white" />
        </button>

        {/* Media Player Area */}
        <div 
          className={`relative w-full bg-black group flex items-center justify-center ${item.type === ContentType.VIDEO ? 'aspect-video' : 'h-[75vh] md:h-[85vh]'}`}
          onContextMenu={(e) => e.preventDefault()} // Disable context menu on the container
        >
          {isPlaying && item.type === ContentType.VIDEO ? (
            <video 
              src={item.mediaUrl} 
              controls 
              autoPlay 
              className="w-full h-full"
              controlsList="nodownload" // Disable native download button
              onContextMenu={(e) => e.preventDefault()} // Disable context menu
            />
          ) : (
            <>
              <img 
                src={item.type === ContentType.PHOTO ? (item.mediaUrl || item.thumbnailUrl) : item.thumbnailUrl} 
                alt={item.title} 
                className={`w-full h-full ${item.type === ContentType.VIDEO ? 'object-cover opacity-60' : 'object-contain'}`} 
                onContextMenu={(e) => e.preventDefault()} // Disable context menu
                draggable={false} // Disable dragging
              />
              <div className="absolute inset-0 flex items-center justify-center">
                 {item.type === ContentType.VIDEO && (
                    <button 
                      onClick={() => setIsPlaying(true)}
                      className="bg-brand-pink hover:bg-brand-pinkHover text-white rounded-full p-6 transition transform hover:scale-110"
                    >
                      <PlayIcon className="w-12 h-12 fill-current" />
                    </button>
                 )}
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-gray to-transparent h-24 pointer-events-none"></div>
            </>
          )}

          {/* Navigation Arrows */}
          {!isPlaying && (
            <>
                {hasPrev && (
                    <button 
                        onClick={(e) => { e.stopPropagation(); onPrev?.(); }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/40 hover:bg-brand-pink rounded-full text-white transition-colors opacity-0 group-hover:opacity-100 duration-300"
                    >
                        <ChevronLeftIcon className="w-8 h-8" />
                    </button>
                )}
                {hasNext && (
                    <button 
                        onClick={(e) => { e.stopPropagation(); onNext?.(); }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/40 hover:bg-brand-pink rounded-full text-white transition-colors opacity-0 group-hover:opacity-100 duration-300"
                    >
                        <ChevronRightIcon className="w-8 h-8" />
                    </button>
                )}
            </>
          )}
        </div>

        {/* Info Area */}
        <div className="p-8">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <span className="text-green-400 font-semibold">98% Relevância</span>
                {item.duration && <span>{Math.floor(item.duration / 60)} min</span>}
                <span className="border border-gray-600 px-1 rounded text-xs">HD</span>
                <span className="border border-gray-600 px-1 rounded text-xs">+18</span>
                
                {/* Numbering for Photos */}
                {totalItems > 0 && (
                  <span className="text-brand-pink font-bold border border-brand-pink/30 bg-brand-pink/10 px-2 py-0.5 rounded text-xs">
                    {currentIndex + 1} / {totalItems}
                  </span>
                )}
              </div>
              
              <h2 className="text-3xl font-bold text-white">{item.title}</h2>
              
              {/* Default Description */}
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                {item.description}
              </p>
            </div>

            {/* Sidebar info */}
            <div className="w-full md:w-1/3 text-sm space-y-2">
              <div className="flex flex-wrap gap-2 mb-4">
                 {item.tags.map(tag => (
                   <span key={tag} className="text-xs bg-gray-700 text-gray-200 px-2 py-1 rounded hover:bg-gray-600 cursor-pointer">
                     {tag}
                   </span>
                 ))}
              </div>
              <p><span className="text-gray-500">Elenco:</span> <span className="text-gray-300 hover:underline cursor-pointer">Modelo A, Modelo B</span></p>
              <p><span className="text-gray-500">Gêneros:</span> <span className="text-gray-300 hover:underline cursor-pointer">{item.tags.join(', ')}</span></p>
              <p><span className="text-gray-500">Cenas:</span> <span className="text-gray-300">Sensual, Sexy</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;