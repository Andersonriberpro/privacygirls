import React, { useRef } from 'react';
import { MediaItem, ContentType } from '../types';
import { PlayIcon, CameraIcon } from './Icons';

interface ContentRowProps {
  id?: string;
  title: string;
  items: MediaItem[];
  onSelect: (item: MediaItem, context: MediaItem[]) => void;
}

const ContentRow: React.FC<ContentRowProps> = ({ id, title, items, onSelect }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  return (
    <div id={id} className="px-4 md:px-12 py-4 space-y-2 group scroll-mt-24">
      <h2 className="text-white text-lg md:text-xl font-semibold hover:text-brand-pink transition-colors cursor-pointer w-fit">
        {title}
      </h2>
      
      <div className="relative">
        <div 
          ref={rowRef}
          className="flex gap-2 overflow-x-scroll no-scrollbar scroll-smooth py-2"
        >
          {items.map((item) => (
            <div 
              key={item.id}
              className="relative flex-none w-[160px] md:w-[240px] aspect-video rounded cursor-pointer transition duration-300 ease-in-out hover:scale-105 hover:z-10 group/item"
              onClick={() => onSelect(item, items)}
            >
              <img 
                src={item.thumbnailUrl} 
                alt={item.title}
                className="w-full h-full object-cover rounded"
              />
              
              {/* Type Badge */}
              <div className="absolute top-2 right-2 bg-black/60 p-1 rounded backdrop-blur-md">
                 {item.type === ContentType.VIDEO ? (
                    <PlayIcon className="w-4 h-4 text-white" />
                 ) : (
                    <CameraIcon className="w-4 h-4 text-white" />
                 )}
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/item:opacity-100 transition-opacity rounded flex items-center justify-center">
                 <PlayIcon className="w-10 h-10 text-brand-pink" />
              </div>
              
              {/* Progress Bar (Video Only) */}
              {item.type === ContentType.VIDEO && item.progress !== undefined && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700 rounded-b overflow-hidden">
                  <div 
                    className="h-full bg-brand-pink" 
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
              )}

              {/* New Badge */}
              {item.isNew && (
                <div className="absolute top-0 left-0 bg-brand-neon text-white text-[10px] font-bold px-2 py-0.5 rounded-br rounded-tl">
                  NOVO
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentRow;