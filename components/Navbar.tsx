import React, { useState, useEffect } from 'react';
import { SearchIcon, BellIcon } from './Icons';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed w-full z-50 transition-colors duration-500 ${isScrolled ? 'bg-brand-black/95 shadow-lg' : 'bg-gradient-to-b from-brand-black/80 to-transparent'}`}>
      <div className="px-4 md:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <h1 
            onClick={scrollToTop}
            className="text-xl md:text-3xl font-bold text-brand-pink tracking-tighter cursor-pointer hover:scale-105 transition-transform"
          >
            PRIVACYGIRLS
          </h1>
          {/* Nav links removed as per request */}
        </div>

        <div className="flex items-center gap-6 text-white">
          <SearchIcon className="w-6 h-6 cursor-pointer hover:text-brand-pink transition" />
          <BellIcon className="w-6 h-6 cursor-pointer hover:text-brand-pink transition" />
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 rounded bg-brand-pink group-hover:bg-white transition overflow-hidden">
               <img src="https://picsum.photos/50/50?random=user" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;