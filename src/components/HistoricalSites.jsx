import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, ArrowRight } from 'lucide-react';

const sites = [
  {
    id: 1,
    name: '강화 고인돌 공원',
    desc: '유네스코 세계문화유산으로 지정된 청동기 시대의 대표적인 거석 유적입니다.',
    image: 'file:///C:/Users/admin/.gemini/antigravity/brain/a0bfca6a-5c1a-43e5-96be-bf77983223e2/ganghwa_dolmen_site_1775596153716.png',
    tag: '선사시대'
  },
  {
    id: 2,
    name: '고려궁지',
    desc: '고려가 몽골의 침략에 맞서 39년간 수도로 삼았던 궁궐 터입니다.',
    image: 'https://images.unsplash.com/photo-1599427423588-75b252069622?auto=format&fit=crop&q=80&w=800',
    tag: '고려시대'
  },
  {
    id: 3,
    name: '광성보',
    desc: '신미양요 당시 치열한 격전이 벌어졌던 서해안의 핵심 방어 기지입니다.',
    image: 'https://images.unsplash.com/photo-1590429448373-ba50567a5051?auto=format&fit=crop&q=80&w=800',
    tag: '조선시대'
  }
];

const HistoricalSites = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h3 className="text-accent-gold text-sm font-semibold tracking-widest uppercase mb-2">Heritage Discovery</h3>
          <h2 className="text-4xl font-serif">강화의 찬란한 유산</h2>
        </div>
        <button className="text-accent-wood font-medium flex items-center gap-1 hover:gap-2 transition-all">
          전체 보기 <ArrowRight size={18} />
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {sites.map((site, index) => (
          <motion.div 
            key={site.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="premium-card overflow-hidden group"
          >
            <div className="relative h-64">
              <img 
                src={site.image} 
                alt={site.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-accent-wood">
                {site.tag}
              </div>
            </div>
            <div className="p-6">
              <h4 className="text-xl mb-3 font-serif group-hover:text-accent-gold transition-colors">{site.name}</h4>
              <p className="text-text-secondary text-sm line-clamp-2 mb-4">
                {site.desc}
              </p>
              <div className="flex items-center gap-2 text-accent-gold font-medium text-sm">
                <Landmark size={16} />
                <span>자세히 보기</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HistoricalSites;
