import React from 'react';
import { FEATURED_CONTENT } from '../constants';
import { PlayIcon, CameraIcon } from './Icons';

interface HeroProps {
  onWatchClick: () => void;
  onPhotosClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onWatchClick, onPhotosClick }) => {
  const item = FEATURED_CONTENT;

  return (
    <div className="relative h-[90vh] md:h-[56.25vw] md:max-h-[85vh] w-full">
      {/* Background Image */}
      <img 
        src={item.thumbnailUrl} 
        alt={item.title} 
        className="w-full h-full object-cover object-center"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/60 to-transparent z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent z-10"></div>

      {/* Content */}
      <div className="absolute top-[10%] md:top-[25%] left-4 md:left-12 max-w-2xl space-y-6 pr-4 z-20">
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
          {item.title}
        </h1>
        <p className="text-white text-sm md:text-lg font-medium drop-shadow-md whitespace-pre-line leading-relaxed max-h-[50vh] overflow-y-auto no-scrollbar">
          {item.description}
        </p>
        
        <div className="flex gap-3 pt-4">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onWatchClick();
            }}
            className="flex items-center gap-2 bg-brand-pink text-white px-6 md:px-8 py-2 md:py-3 rounded hover:bg-brand-pinkHover transition font-semibold hover:scale-105 active:scale-95 cursor-pointer"
          >
            <PlayIcon className="w-6 h-6 fill-current" />
            Assistir
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onPhotosClick();
            }}
            className="flex items-center gap-2 bg-gray-500/70 text-white px-6 md:px-8 py-2 md:py-3 rounded hover:bg-gray-500/50 transition font-semibold backdrop-blur-sm hover:scale-105 active:scale-95 cursor-pointer"
          >
            <CameraIcon className="w-6 h-6" />
            Ver Fotos
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;