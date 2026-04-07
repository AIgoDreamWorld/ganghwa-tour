import React from 'react';
import { Menu, Search, MapPin } from 'lucide-react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect no-line py-4 px-6 flex justify-between items-center shadow-soft">
      <div className="flex items-center gap-2">
        <MapPin size={20} className="text-accent-gold" />
        <h1 className="text-xl tracking-tight" style={{ fontFamily: 'var(--font-serif)' }}>
          강화<span className="text-accent-gold font-normal">.</span>가이드
        </h1>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-bg-secondary rounded-full transition-colors">
          <Search size={22} className="text-accent-wood" />
        </button>
        <button className="p-2 hover:bg-bg-secondary rounded-full transition-colors">
          <Menu size={22} className="text-accent-wood" />
        </button>
      </div>
    </header>
  );
};

export default Header;
