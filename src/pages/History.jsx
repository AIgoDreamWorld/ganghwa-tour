import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Search, Share2, Navigation, Clock, Info, Shield, Map as MapIcon, Home, User, ScrollText, Flower2 } from 'lucide-react';

const History = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-surface min-h-screen pb-40 font-body selection:bg-primary/30 antialiased">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-background/70 backdrop-blur-md flex justify-between items-center px-6 py-4 border-b border-white/5">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="text-primary hover:bg-primary/10 p-2 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </button>
          <h1 className="serif font-bold text-xl tracking-tight text-primary uppercase tracking-widest">Ganghwa</h1>
        </div>
        <div className="flex items-center gap-4">
          <Search size={22} className="text-secondary-fixed-dim cursor-pointer hover:text-primary transition-colors" />
          <Share2 size={22} className="text-secondary-fixed-dim cursor-pointer hover:text-primary transition-colors" />
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative h-[70vh] w-full overflow-hidden">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            alt="Goryeo Palace Site" 
            className="absolute inset-0 w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDErTT53Xl0vFeJy1LKxu06skfPdapTJ1msPU104Yjd7Zf2sHbe0_iuDkwuty3uTRLAN_Ib_V1GNUCfD_V7WwqO5AD3e-xxmNCOe2JPhIVQmhiIlgj9yChbvjERnsxZ6g3JieobiCBiaVhj5qQ8tnlsd1exEp6z5Sq5v7c3QRdPfgWMaOPK7rFipqlol2mvX3JmiNhSG8fSgr1QiKGnA-2o_I8nYtMkdWz-OW4XJqri3SKPWXsdXrW6S3p0_63RTeCuNxZURwphnxeM"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background"></div>
          <div className="absolute bottom-12 left-0 w-full px-8">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary tracking-[0.2em] text-xs font-bold uppercase mb-4 block"
            >
              Historical Heritage
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="serif text-5xl md:text-7xl font-bold text-on-background mb-2"
            >
              고려궁지
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-secondary-fixed-dim tracking-widest uppercase"
            >
              Goryeo Palace Site
            </motion.p>
          </div>
        </section>

        {/* Content Canvas */}
        <div className="px-8 mt-4 relative z-10 space-y-12 max-w-5xl mx-auto">
          {/* Sub-Info Row */}
          <div className="flex flex-wrap items-center gap-8 py-6 border-y border-white/5">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-secondary-fixed-dim tracking-widest uppercase">Category</span>
              <span className="text-sm font-bold text-on-surface">역사/유적</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-secondary-fixed-dim tracking-widest uppercase">Walk Time</span>
              <span className="text-sm font-bold text-on-surface">약 40분</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-secondary-fixed-dim tracking-widest uppercase">Status</span>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#e9c176]"></span>
                <span className="text-sm font-bold text-on-surface">관람 가능</span>
              </div>
            </div>
          </div>

          {/* Story Section */}
          <section className="max-w-3xl">
            <h3 className="serif text-3xl text-primary-fixed-dim mb-8">대몽항쟁의 결기가 서린 곳</h3>
            <div className="text-on-surface-variant leading-relaxed space-y-6 text-lg">
              <p>고려가 몽골의 침략에 맞서 강화도로 수도를 옮겼던 39년간의 역사가 고스란히 담긴 장소입니다. 1232년부터 1270년까지 고려의 임시 궁궐로 사용되었으며, 험난했던 대몽항쟁의 상징적인 중심지였습니다.</p>
              <p>비록 당시의 화려한 궁궐 건물들은 소실되었으나, 조선 시대에 들어와 강화유수부 동헌과 이방청 등이 세워지며 행정의 중심지로 기능했습니다. 오늘날 이곳은 역사의 층위가 겹겹이 쌓인 고요한 산책로가 되어 방문객들을 맞이하고 있습니다.</p>
            </div>
          </section>

          {/* Details Section */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-surface-container p-8 rounded-sm flex flex-col gap-6 shadow-sm border border-white/5">
              <div className="space-y-4">
                <div className="flex justify-between items-start border-b border-white/5 pb-4">
                  <span className="text-[11px] font-bold text-secondary-fixed-dim uppercase tracking-widest">관람시간</span>
                  <span className="text-sm font-bold text-on-surface">09:00 - 18:00 (연중 무휴)</span>
                </div>
                <div className="flex justify-between items-start border-b border-white/5 pb-4">
                  <span className="text-[11px] font-bold text-secondary-fixed-dim uppercase tracking-widest">입장료</span>
                  <div className="text-right">
                    <span className="text-sm font-bold text-on-surface block">무료</span>
                    <span className="text-[10px] text-on-surface-variant">Free Admission</span>
                  </div>
                </div>
                <div className="flex justify-between items-start pt-2">
                  <span className="text-[11px] font-bold text-secondary-fixed-dim uppercase tracking-widest">주소</span>
                  <span className="text-sm font-bold text-on-surface text-right max-w-[200px]">인천광역시 강화군 강화읍 강화대로 394</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-low p-8 rounded-sm flex flex-col gap-6 border border-white/5">
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-on-surface-variant">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Navigation size={18} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-tighter opacity-60">Parking</p>
                    <p className="text-sm font-medium">인근 공영주차장 이용 가능</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-on-surface-variant">
                   <div className="w-10 h-10 rounded-full bg-red-400/10 flex items-center justify-center text-red-400">
                    <Shield size={18} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-tighter opacity-60">Pets</p>
                    <p className="text-sm font-medium">반려동물 동반 금지</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-on-surface-variant">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                    <Info size={18} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-tighter opacity-60">Notice</p>
                    <p className="text-sm font-medium">문화재 보호를 위한 취식 금지</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Related Places */}
          <section className="pb-12">
            <div className="flex justify-between items-end mb-8">
              <h4 className="serif text-2xl text-on-surface">주변 탐방로</h4>
              <span className="text-xs text-secondary-fixed-dim tracking-widest uppercase cursor-pointer hover:text-primary transition-colors">View All</span>
            </div>
            <div className="flex gap-6 overflow-x-auto pb-4 -mx-4 px-4 no-scrollbar">
              {/* Card 1 */}
              <motion.div whileHover={{ y: -5 }} className="min-w-[280px] group cursor-pointer">
                <div className="relative h-48 mb-4 overflow-hidden rounded-sm bg-surface-container">
                  <img 
                    alt="강화산성" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAavRdl_uegNBqnEvgwoeBZHkrjuEAjlJ_YSGnMUBEgeIO89Oo1tny9aFVV1GvNfL5sy-uNL3vCKyItVMvGk8czRFKrjfYViYOxv4iv_QkvnhOcbp_lbOPYevWVDGoI942Y_KfawmMsChT8rxcmid1NM0X0dm3Jp11SGFOwQqn5OpOmmFmN80PmxXWY85Ke8qHewav7cnOr73pHZDJVZK_1l0o8Lwbm22d7JjRKQ-8AgirSceq9DCajv5y_aDqsgXpwNJOHgn4Xpsvf"
                  />
                  <div className="absolute inset-0 bg-black/40"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-primary text-background px-2 py-0.5 text-[10px] font-bold rounded-sm uppercase tracking-wider mb-2 inline-block">Historical</span>
                    <p className="serif text-xl text-white">강화산성</p>
                  </div>
                </div>
                <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">고려 시대 도성을 방어하기 위해 쌓은 산성으로, 성벽을 따라 걷는 경관이 일품입니다.</p>
              </motion.div>
              {/* Card 2 */}
              <motion.div whileHover={{ y: -5 }} className="min-w-[280px] group cursor-pointer">
                <div className="relative h-48 mb-4 overflow-hidden rounded-sm bg-surface-container">
                  <img 
                    alt="용흥궁" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEHTS0aGX4IlqwFBh4D5-6bisf7PiR4GOZ1J8znivA6CS9KEnUTYrIR7J0NVbgj64b0pCa-0mUOR0oaw4hP5kuAH7IvYlmxjnPkXtc_p1Ykrs1XIxuQbiNVP442-XtmfDoFFB7c3e1h2kAalDAFIMCEoFy5-GmSZzRbTK6QUkh-QIQW4FOVJ5qbtECydS9oaCsxHbgeMOJFKNkiJSgkaJx6IS-D8mKBW6JuZNnhLrsL1EDSWs2v8Ig_2xKc8hJzx1ZqLalNieqLkzF"
                  />
                  <div className="absolute inset-0 bg-black/40"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-primary text-background px-2 py-0.5 text-[10px] font-bold rounded-sm uppercase tracking-wider mb-2 inline-block">Palace</span>
                    <p className="serif text-xl text-white">용흥궁</p>
                  </div>
                </div>
                <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">조선 제25대 철종 임금이 왕위에 오르기 전 살았던 잠저로, 소박하면서도 기품 있는 공간입니다.</p>
              </motion.div>
            </div>
          </section>
        </div>
      </main>

      {/* CTA Button */}
      <div className="fixed bottom-24 left-0 w-full p-6 z-40 bg-gradient-to-t from-background via-background/90 to-transparent">
        <button className="w-full py-4 bg-primary text-background font-bold rounded-sm shadow-[0_20px_40px_rgba(233,193,118,0.3)] flex items-center justify-center gap-3 active:scale-95 transition-transform">
          <Navigation size={18} />
          <span className="tracking-widest text-sm uppercase">구글 지도 길안내</span>
        </button>
      </div>

      {/* BottomNavBar */}
       <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pt-3 pb-8 bg-background/80 backdrop-blur-xl z-50 border-t border-white/5">
        <Link to="/" className="flex flex-col items-center justify-center text-on-surface/40 gap-1 hover:text-primary transition-all active:scale-90 duration-300">
          <Home size={24} />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">홈</span>
        </Link>
        <Link to="/history" className="flex flex-col items-center justify-center text-primary gap-1 transition-all active:scale-90 duration-300">
          <ScrollText size={24} fill="currentColor" />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">역사</span>
        </Link>
        <Link to="/healing" className="flex flex-col items-center justify-center text-on-surface/40 gap-1 hover:text-primary transition-all active:scale-90 duration-300">
          <Flower2 size={24} />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">Healing</span>
        </Link>
        <Link to="/mypage" className="flex flex-col items-center justify-center text-on-surface/40 gap-1 hover:text-primary transition-all active:scale-90 duration-300">
          <User size={24} />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">마이</span>
        </Link>
      </nav>
    </div>
  );
};

export default History;
