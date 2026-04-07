import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Search, Mic, Locate, Plus, Minus, Star, Clock, Home, ScrollText, Flower2, Utensils, Castle, Sparkles, User } from 'lucide-react';

const Map = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-surface min-h-screen font-body overflow-hidden antialiased selection:bg-primary/30">
      {/* Interactive Map Background (Placeholder) */}
      <div className="fixed inset-0 z-0 bg-surface-dim">
        <img 
          className="w-full h-full object-cover opacity-30 mix-blend-luminosity grayscale shadow-inner" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqIOpUOMKy0fbfXcGJYe5umNC2Qj7AY56CEetPcJmCVN31cO1ogtWTihAURgT2bW5be7BNogH3r3JcrLwq8-zJmv_txy1jyIuS0c0aH2cCp2K0s8yIyt-79yThiG9XlYmIZkmviHp5UnrZ0DpNsgIjzCRXg-bO3vXbvJA6-T7mHmBjJW_I3CyBvlBeMccHpoFpsUIdyUlLpVdoPJ-XzsZZQtpuW3_KitrjoOj63yEq9KvQFIbhRIbn2JwZ4CcMryMkQ9o22swIRit0"
          alt="Ganghwa Topography"
        />
        
        {/* Markers */}
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          className="absolute top-[45%] left-[52%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
        >
          <div className="bg-primary p-2 rounded-sm shadow-[0_0_15px_rgba(233,193,118,0.5)] transform rotate-45 scale-110 cursor-pointer hover:scale-125 transition-transform">
            <Castle size={20} className="-rotate-45 text-background fill-current" />
          </div>
          <div className="mt-2 px-3 py-1 bg-surface-container/80 backdrop-blur-md rounded-sm shadow-xl">
            <p className="text-primary serif font-bold text-xs uppercase tracking-tight">고려궁지</p>
          </div>
        </motion.div>

        {/* Seokmodo Marker */}
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}
          className="absolute top-[60%] left-[25%] flex flex-col items-center"
        >
          <div className="bg-secondary p-2 rounded-sm shadow-[0_0_15px_rgba(186,198,236,0.3)] transform rotate-45 cursor-pointer hover:scale-125 transition-transform">
            <Flower2 size={18} className="-rotate-45 text-background fill-current" />
          </div>
          <div className="mt-2 px-3 py-1 bg-surface-container/80 backdrop-blur-md rounded-sm shadow-xl">
            <p className="text-secondary serif font-bold text-xs uppercase tracking-tight">석모도 자연휴양림</p>
          </div>
        </motion.div>

        {/* Hwagae Garden Marker */}
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }}
          className="absolute top-[30%] left-[15%] flex flex-col items-center"
        >
          <div className="bg-secondary p-2 rounded-sm shadow-[0_0_15px_rgba(186,198,236,0.3)] transform rotate-45 cursor-pointer hover:scale-125 transition-transform">
            <Sparkles size={18} className="-rotate-45 text-background fill-current" />
          </div>
          <div className="mt-2 px-3 py-1 bg-surface-container/80 backdrop-blur-md rounded-sm shadow-xl">
            <p className="text-secondary serif font-bold text-xs uppercase tracking-tight">화개정원</p>
          </div>
        </motion.div>
      </div>

      {/* Floating Top Bar */}
      <header className="fixed top-0 w-full z-50 px-4 pt-6">
        <div className="max-w-md mx-auto space-y-4">
          <div className="bg-background/70 backdrop-blur-xl rounded-sm px-4 h-14 flex items-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/5">
            <Search size={20} className="text-primary mr-3" />
            <span className="text-on-surface/40 font-medium text-sm flex-grow">어디로 떠나볼까요?</span>
            <Mic size={20} className="text-on-surface/40" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {['전체', '역사/유적', '로컬맛집', '이색체험', '자연/힐링'].map((category, i) => (
              <button 
                key={category}
                className={`flex-shrink-0 px-5 py-2 font-bold text-xs rounded-sm transition-all ${i === 0 ? 'bg-primary text-background shadow-[0_5px_15px_rgba(233,193,118,0.2)]' : 'bg-background/70 backdrop-blur-md text-on-surface border border-white/5 hover:bg-primary/10'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Map Controls */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        <button className="w-12 h-12 bg-background/80 backdrop-blur-xl text-primary rounded-sm flex items-center justify-center shadow-lg border border-white/5 hover:bg-primary/20 transition-all active:scale-90">
          <Locate size={22} />
        </button>
        <div className="flex flex-col bg-background/80 backdrop-blur-xl rounded-sm shadow-lg border border-white/5">
          <button className="w-12 h-12 text-on-surface flex items-center justify-center border-b border-white/5 hover:bg-white/5 transition-all">
            <Plus size={20} />
          </button>
          <button className="w-12 h-12 text-on-surface flex items-center justify-center hover:bg-white/5 transition-all">
            <Minus size={20} />
          </button>
        </div>
      </div>

      {/* Bottom Detail Card */}
      <main className="fixed bottom-28 w-full z-40 px-4">
        <motion.div 
          initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          className="max-w-md mx-auto bg-surface-container-low backdrop-blur-xl rounded-sm overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.5)] border border-white/10"
        >
          <div className="flex p-5 gap-4">
            <div className="w-24 h-24 flex-shrink-0 rounded-sm overflow-hidden bg-surface-container">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAs7Upy6gV-jSpLYLjJ2VvHy-9-HlCOOfi3XOS14iFGcKAlQILPNFs1HJtDKlF08H-obi-7Iv3yhrrjp0GRDBfOEpfQvOv9uU36dPhIcf6RFEDDRE6K9QtviNbuyOvrxH3vMMkIfMUtI4rDf8_dwtf3tddlagsFtxCHQnsU9aertUCKzPKwYptHUI-lpWm4UgWJyCm8haDjk8gpgC3ZrbNg4jEBLTcjJe9lEZa6tUs_chty2IwdYQf8iS3x9HNnoYkqGTu_8D17OXVQ"
                alt="Detail"
              />
            </div>
            <div className="flex flex-col justify-between flex-grow">
              <div>
                <span className="text-[10px] text-secondary font-bold uppercase tracking-wider">역사/유적</span>
                <h2 className="text-xl serif font-bold text-primary mt-0.5 tracking-tight">고려궁지</h2>
                <div className="flex items-center text-on-surface/60 mt-1">
                  <Navigation size={12} className="mr-1 text-primary" />
                  <span className="text-xs font-medium">내 위치에서 1.2km</span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs font-medium text-on-surface/40">
                <span className="flex items-center"><Star size={12} className="mr-1 text-primary fill-current" /> 4.8</span>
                <span className="flex items-center"><Clock size={12} className="mr-1" /> 09:00 - 18:00</span>
              </div>
            </div>
          </div>
          <div className="px-5 pb-6">
            <button className="w-full h-14 bg-primary text-background font-black tracking-tight flex items-center justify-center gap-2 rounded-sm shadow-[0_10px_30px_rgba(233,193,118,0.3)] hover:opacity-90 active:scale-[0.98] transition-all">
              <Navigation size={20} className="fill-current" />
              구글 지도 연계 길안내
            </button>
          </div>
        </motion.div>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pt-3 pb-8 bg-background/80 backdrop-blur-xl z-50 border-t border-white/5">
        <Link to="/" className="flex flex-col items-center justify-center text-on-surface/40 gap-1 hover:text-primary transition-all active:scale-90 duration-300">
          <Home size={24} />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">홈</span>
        </Link>
        <Link to="/history" className="flex flex-col items-center justify-center text-on-surface/40 gap-1 hover:text-primary transition-all active:scale-90 duration-300">
          <ScrollText size={24} />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">역사</span>
        </Link>
        <Link to="/map" className="flex flex-col items-center justify-center text-primary gap-1 transition-all active:scale-90 duration-300">
          <MapIcon size={24} fill="currentColor" />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">지도</span>
        </Link>
        <Link to="/healing" className="flex flex-col items-center justify-center text-on-surface/40 gap-1 hover:text-primary transition-all active:scale-90 duration-300">
          <Flower2 size={24} />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">Healing</span>
        </Link>
      </nav>
    </div>
  );
};

export default Map;
