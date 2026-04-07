import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, Search, Star, MapPin, Navigation, Map as MapIcon, Home, ScrollText, Flower2, User, Utensils } from 'lucide-react';

const Gourmet = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-surface min-h-screen pb-32 font-body selection:bg-primary/30 antialiased">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-background/70 backdrop-blur-xl flex flex-col px-6 pt-4 pb-2 border-b border-white/5">
        <div className="flex items-center justify-between">
          <Menu size={24} className="text-primary cursor-pointer hover:opacity-80 transition-opacity" />
          <h1 className="serif font-bold text-2xl tracking-tight text-primary">Explorer</h1>
          <Search size={24} className="text-primary cursor-pointer hover:opacity-80 transition-opacity" />
        </div>
        <nav className="flex gap-6 mt-4 overflow-x-auto pb-1 no-scrollbar">
          <button className="text-primary border-b-2 border-primary pb-1 flex-shrink-0 text-sm font-bold">전체</button>
          <button className="text-on-surface/40 hover:text-primary transition-colors flex-shrink-0 text-sm">향토맛집</button>
          <button className="text-on-surface/40 hover:text-primary transition-colors flex-shrink-0 text-sm">전통체험</button>
          <button className="text-on-surface/40 hover:text-primary transition-colors flex-shrink-0 text-sm">숙박</button>
        </nav>
      </header>

      <main className="pt-32 pb-24 px-6 max-w-5xl mx-auto">
        {/* Header Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h2 className="serif text-5xl font-bold text-on-surface tracking-tighter mb-2">
            강화의 <span className="text-primary">맛</span>과 <span className="text-primary">멋</span>
          </h2>
          <p className="text-secondary-fixed-dim opacity-80 text-sm tracking-wide">Elegant Heritage & Gourmet Journey in Ganghwa</p>
        </motion.section>

        {/* Search & Filters */}
        <section className="mb-12 space-y-6">
          <div className="relative">
            <input 
              className="w-full bg-transparent border-b border-white/20 text-on-surface placeholder:text-on-surface/30 py-4 pl-0 pr-10 focus:ring-0 focus:border-primary transition-all duration-500" 
              placeholder="검색어를 입력하세요" 
              type="text"
            />
            <Search size={20} className="absolute right-0 top-1/2 -translate-y-1/2 text-primary opacity-60" />
          </div>
          <div className="flex flex-wrap gap-2">
            {['강화인삼', '순무김치', '도자기마을', '갯벌체험'].map((tag) => (
              <span key={tag} className="px-4 py-1.5 rounded-full bg-white/5 text-on-surface/60 text-[11px] font-medium tracking-[0.05rem] uppercase border border-white/5 hover:border-primary/30 hover:text-primary transition-colors cursor-pointer">
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Content Feed */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Card 1: Large Featured */}
          <motion.article 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-12 lg:col-span-8 bg-surface-container-low group overflow-hidden border border-white/5 rounded-sm"
          >
            <div className="relative h-[400px] overflow-hidden">
              <img 
                alt="Ginseng Beef Bone Soup" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLXJcDzAqJDxsaojkqOKRlAPS67fcxPetH0K9xh3jPyoPXuR_MpTcFLgBs-RX0X775Wpnfn7SXGflwXFP-OR4YNTo_d2UoqAnbLFZrv1FmfIWe6_Y_7MHNntmRcl2cAHfd2w-A39SYa32Nz1wX7AjPhT7P16e0rIVTNMzHGq_ftE2T0lzjnbjG3uCfYM3gILgBhgTc7nx1mwB1zO3zXw85efzQC_vXve9m3aLNKssQGK9LGFpKWEghHeTKw6r6ur4u507BCLO8dLJ5"
              />
              <div className="absolute top-6 left-6 flex gap-2">
                <span className="bg-primary text-background text-[10px] font-bold px-3 py-1 uppercase tracking-widest">Premium</span>
              </div>
            </div>
            <div className="p-8 flex justify-between items-end">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Star size={14} className="text-primary fill-current" />
                  <span className="text-primary font-bold text-sm tracking-widest">4.9</span>
                </div>
                <h3 className="serif text-3xl font-bold text-on-surface">강화 인삼 곰탕</h3>
                <p className="text-on-surface-variant text-sm opacity-70">명인이 끓인 깊은 맛의 보양식</p>
              </div>
              <button className="w-12 h-12 flex items-center justify-center bg-surface-container rounded-full hover:bg-primary hover:text-background transition-all duration-300 shadow-lg active:scale-90">
                <MapPin size={22} />
              </button>
            </div>
          </motion.article>

          {/* Card 2: Medium Vertical */}
          <motion.article 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-6 lg:col-span-4 bg-surface-container-high group border border-white/5 rounded-sm"
          >
            <div className="relative h-[300px] overflow-hidden">
              <img 
                alt="Turnip Kimchi" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeKkdMZvuQa0rsuU_mzURoi637G2Rtx85zSLW5h6XkErNyHLy6Zhw83aUUoSoaDta5d11b3466W05q9RLfas-Gogrpyhrh0H1wawox0q3Oq7PkEJWEnBKhIOaPPjyFw17LCAeRQ7hnh0AmVKjsFtwzZxJ4k7Rkv621gGUgTXOegEFodt7B-UfNcnqzjHtrY-QvrhluOe6ivSsGvefVKCZibxPlKydMihCE07Ma3MlPeEyqaTq9dY9cZ5-ZpF4xh_CC74kCkc6Jd0_K"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="serif text-2xl font-bold text-on-surface leading-tight">강화 순무 명가의 집</h3>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-on-surface/40 uppercase tracking-[0.2em]">Gastronomy</span>
                <Navigation size={18} className="text-on-surface/40 hover:text-primary cursor-pointer transition-colors" />
              </div>
            </div>
          </motion.article>

          {/* Card 3: Experience Wide */}
          <motion.article 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-12 bg-surface-container flex flex-col md:flex-row overflow-hidden border border-white/5 rounded-sm"
          >
            <div className="md:w-1/2 relative h-[250px] md:h-auto overflow-hidden">
              <img 
                alt="Sochang Weaving" 
                className="w-full h-full object-cover transition-transform duration-[2000ms] hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8AMfMb1Vao3eIiy3QgVFUv5_pRi_qnvzInCYsBWkQ3IyAz994SamnWC7jAsay19CczZnLSMKubsZMDJwOfe-NtzLT4ZJEptGOVFfV9TG30ghOxI4jnnWmI4TfzLdv6HXPq5i8PGNpFGFR2vH1Gwco85HBrywPtY38_ZinW7qwzIt2tQblEaLbYq-O71cVmwmBB2u0HcOLwKD6xjTHTHfXuWfx_u6nvPnTUbE6DOsDkGAbQWRoC5GkLlKttzPai6lRjeHGRLWxWYYK"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent"></div>
            </div>
            <div className="md:w-1/2 p-10 flex flex-col justify-center bg-surface-container-low">
              <span className="text-primary text-[11px] font-bold tracking-[0.3em] uppercase mb-4">Culture & Craft</span>
              <h3 className="serif text-3xl font-bold text-on-surface mb-4">강화 소창체험관</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-8">강화의 전통 면직물 '소창'의 숨결을 느끼고 직접 다도와 체험을 즐기는 공간입니다.</p>
              <div className="flex items-center gap-6">
                <button className="bg-primary text-background px-6 py-3 text-xs font-black uppercase tracking-widest rounded-sm shadow-[0_10px_30px_rgba(233,193,118,0.2)] hover:opacity-90 active:scale-95 transition-all">
                  체험 예약하기
                </button>
                <MapIcon size={24} className="text-primary/40 hover:text-primary transition-colors cursor-pointer" />
              </div>
            </div>
          </motion.article>
        </div>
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
        <Link to="/gourmet" className="flex flex-col items-center justify-center text-primary gap-1 transition-all active:scale-90 duration-300">
          <Utensils size={24} fill="currentColor" />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">Gourmet</span>
        </Link>
        <Link to="/healing" className="flex flex-col items-center justify-center text-on-surface/40 gap-1 hover:text-primary transition-all active:scale-90 duration-300">
          <Flower2 size={24} />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">Healing</span>
        </Link>
      </nav>
    </div>
  );
};

export default Gourmet;
