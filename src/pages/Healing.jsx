import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Trees, Waves, Flower2, Droplets, Footprints, Map as MapIcon, Compass, Mountain, Sparkles, User } from 'lucide-react';

const Healing = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-surface min-h-screen pb-32 font-body selection:bg-primary/30">
      {/* Hanji Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-background/70 backdrop-blur-md flex items-center px-6 h-16 border-b border-white/5">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="text-primary hover:bg-primary/10 p-2 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </button>
          <h1 className="serif font-bold text-xl tracking-tight text-primary">Nature & Healing</h1>
        </div>
      </header>

      <main className="relative pt-24 px-6 md:px-12 max-w-5xl mx-auto">
        {/* Editorial Header */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="text-primary text-xs tracking-[0.2em] uppercase mb-4 opacity-80 font-medium">Curated Journey</p>
          <h2 className="serif text-4xl md:text-6xl font-bold leading-tight text-on-surface mb-6">
            강화의 푸른 쉼표:<br/>
            자연 & 힐링 명소 가이드
          </h2>
          <div className="w-16 h-[2px] bg-primary/30 mb-8"></div>
          <p className="text-on-surface-variant max-w-xl leading-relaxed text-lg">
            Ganghwa's Blue Pause: A curated selection of destinations where the earth breathes and the soul finds silence. Discover the modern heritage of healing.
          </p>
        </motion.section>

        {/* Primary Spot 1: Bento Style Card - Seokmodo */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-7 relative group"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm bg-surface-container-low shadow-2xl relative">
              <img 
                alt="Seokmodo Forest" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuASTpMwLfdE_Jr0vSD138eH9apdsuCeXF2dD5XnWB05u9abM3VEz0FfhCTVS5gQwyNE_ECbJpNPfzlvWVlgAuDB8N6KhiXWNijwNh5sxuf8xh89v9ewFTE3Fogyoo37JzRsMMJWGva9rkvQ7JWUMKn6cLi2Nmu0rbf8FEZbVIhU3ZJ3PhsMh-NN_VohvQ2OE2cE8bGfeeNZkG96c9b3Vj_EyGlWSNpyuzyUd4qYGQaMateNt6H_oYfXyO-sM2xnN_1SLh3t1nouY6J7"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <span className="text-primary text-[10px] tracking-widest uppercase bg-primary/20 px-3 py-1 backdrop-blur-md rounded-full font-bold border border-primary/20">
                  Forest Bathing
                </span>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-5 flex flex-col justify-center"
          >
            <h3 className="serif text-3xl font-bold mb-4 text-primary-fixed-dim">석모도 자연휴양림</h3>
            <p className="text-on-surface-variant leading-relaxed mb-6">
              Seokmodo National Recreation Forest offers a unique sanctuary where the deep fragrance of the mountains meets the salty breeze of the West Sea. Experience total immersion in the 'Green Silence.'
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-sm bg-surface-container-low hover:bg-surface-container-high transition-colors group cursor-default">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors">
                  <Mountain size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">Ancient Pine Groves</p>
                  <p className="text-xs text-on-surface-variant">Restorative phytoncide walk</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-sm bg-surface-container-low hover:bg-surface-container-high transition-colors group cursor-default">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors">
                  <Waves size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">West Sea Panorama</p>
                  <p className="text-xs text-on-surface-variant">Observation deck at 300m</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Primary Spot 2: Asymmetric Layout - Hwagae Garden */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-24 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-5 order-2 md:order-1"
          >
            <h3 className="serif text-3xl font-bold mb-4 text-primary-fixed-dim">화개정원</h3>
            <p className="text-on-surface-variant leading-relaxed mb-8">
              Hwagae Garden on Gyodongdo is a masterpiece of landscape architecture. The Skywalk extends like a path to the clouds, bridging the history of the northern border with the timeless beauty of nature.
            </p>
            <button className="bg-primary text-background px-8 py-4 text-xs font-bold tracking-[0.15em] uppercase hover:opacity-90 transition-all shadow-[0_32px_64px_-12px_rgba(233,193,118,0.3)] rounded-sm active:scale-95">
              View Details
            </button>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-7 order-1 md:order-2"
          >
            <div className="aspect-video overflow-hidden rounded-sm bg-surface-container-low shadow-2xl relative group">
              <img 
                alt="Hwagae Garden" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCllblgcGT5nYOCTMLV4b7F9a1PZOR4SoGGTgd8UIyMcyE5ziHuXLf9iFM96UYbwd69myDtWdDMihsDX8OOmmE64A91obb-LW0EVlY2TC6gDpvVn8PK2sx57mUzUmIPzFETsb6An5IN0N-OKp8OAMBoXZcviUQN83zLQkyqSHL_HZnSy4ixaKs0X-xbPY9Wrz9LismXwpHqdW4ioGbMTqidCWb4RmpMuxwy9X95kiwp5i_nD-Mjste_y3ZWygckQM69kPZmH47ll-4K"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-0 right-0 p-6 overflow-hidden">
                <span className="serif text-8xl text-white/5 font-bold select-none translate-x-4 translate-y--4">02</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Healing Benefits Section */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-12">
            <h4 className="serif text-2xl font-bold">Healing Modalities</h4>
            <div className="h-px flex-grow mx-8 bg-white/10"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-surface-container-low p-8 rounded-sm text-center group hover:bg-surface-container hover:shadow-xl transition-all duration-300 border border-white/5"
            >
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-background transition-all duration-500">
                <Trees size={32} />
              </div>
              <h5 className="serif text-lg font-bold mb-2">Forest Bathing</h5>
              <p className="text-sm text-on-surface-variant leading-relaxed">Lower cortisol levels through deliberate sensory immersion in the woods.</p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-surface-container-low p-8 rounded-sm text-center group hover:bg-surface-container hover:shadow-xl transition-all duration-300 border border-white/5"
            >
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-background transition-all duration-500">
                <Droplets size={32} />
              </div>
              <h5 className="serif text-lg font-bold mb-2">Ocean Meditation</h5>
              <p className="text-sm text-on-surface-variant leading-relaxed">The rhythmic sound of the tides at Ganghwa's shores to calm the mind.</p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-surface-container-low p-8 rounded-sm text-center group hover:bg-surface-container hover:shadow-xl transition-all duration-300 border border-white/5"
            >
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-background transition-all duration-500">
                <Footprints size={32} />
              </div>
              <h5 className="serif text-lg font-bold mb-2">Mindful Walks</h5>
              <p className="text-sm text-on-surface-variant leading-relaxed">Slow-paced trails designed for reflection and historical connection.</p>
            </motion.div>
          </div>
        </section>

        {/* Guided Trails */}
        <section className="mb-32">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
            <h4 className="serif text-2xl font-bold">Guided Trails</h4>
          </div>
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-surface-container-lowest rounded-sm hover:translate-x-2 transition-transform border-l-2 border-primary/20 group cursor-pointer hover:bg-surface-container-low">
              <div>
                <h6 className="serif text-lg font-bold text-on-surface">Seokmo-do Ridge Walk</h6>
                <p className="text-xs text-on-surface-variant tracking-wider uppercase mt-1">Difficulty: Moderate • Scenic Ridge</p>
              </div>
              <div className="flex items-center gap-8 mt-4 md:mt-0">
                <div className="text-center">
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Distance</p>
                  <p className="font-bold text-primary">3.5km</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Time</p>
                  <p className="font-bold text-primary">120 min</p>
                </div>
                <Sparkles size={20} className="text-primary/40 group-hover:text-primary transition-colors" />
              </div>
            </div>
            <div className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-surface-container-lowest rounded-sm hover:translate-x-2 transition-transform border-l-2 border-primary/20 group cursor-pointer hover:bg-surface-container-low">
              <div>
                <h6 className="serif text-lg font-bold text-on-surface">Gyodong Peace Garden Loop</h6>
                <p className="text-xs text-on-surface-variant tracking-wider uppercase mt-1">Difficulty: Easy • Family Friendly</p>
              </div>
              <div className="flex items-center gap-8 mt-4 md:mt-0">
                <div className="text-center">
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Distance</p>
                  <p className="font-bold text-primary">2.1km</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Time</p>
                  <p className="font-bold text-primary">45 min</p>
                </div>
                <Sparkles size={20} className="text-primary/40 group-hover:text-primary transition-colors" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Action Button */}
      <button className="fixed bottom-28 right-6 z-50 bg-primary text-background flex items-center gap-3 px-6 py-4 rounded-full shadow-[0_20px_40px_rgba(233,193,118,0.3)] hover:scale-105 active:scale-95 transition-all group">
        <MapIcon size={20} className="group-hover:rotate-12 transition-transform" />
        <span className="font-bold tracking-tight">길안내 시작</span>
      </button>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pt-3 pb-8 bg-background/80 backdrop-blur-xl z-50 border-t border-white/5">
        <Link to="/" className="flex flex-col items-center justify-center text-on-surface/40 gap-1 hover:text-primary transition-all active:scale-90 duration-300">
          <Compass size={24} />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">Discover</span>
        </Link>
        <Link to="/history" className="flex flex-col items-center justify-center text-on-surface/40 gap-1 hover:text-primary transition-all active:scale-90 duration-300">
          <Mountain size={24} />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">History</span>
        </Link>
        <Link to="/healing" className="flex flex-col items-center justify-center text-primary gap-1 transition-all active:scale-90 duration-300">
          <Flower2 size={24} fill="currentColor" />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">Healing</span>
        </Link>
        <Link to="/mypage" className="flex flex-col items-center justify-center text-on-surface/40 gap-1 hover:text-primary transition-all active:scale-90 duration-300">
          <User size={24} />
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">My Ganghwa</span>
        </Link>
      </nav>
    </div>
  );
};

export default Healing;
