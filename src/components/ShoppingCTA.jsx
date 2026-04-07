import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';

const ShoppingCTA = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto wood-accent-bg rounded-3xl p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
        
        <div className="relative z-10 max-w-xl">
          <div className="flex items-center gap-2 text-accent-gold mb-4">
            <ShoppingBag size={20} />
            <span className="font-semibold tracking-widest text-xs uppercase">Ganghwa Local Market</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6 leading-tight">
            강화의 땅이 길러낸 <br /> 정직한 맛을 만나보세요
          </h2>
          <p className="text-white/70 mb-8 leading-relaxed">
            강화 섬 쌀부터 순무 김치, 약쑥까지. 역사 탐방 후 강화의 우수한 농특산물을 직거래 가격으로 집에서 편하게 받아보실 수 있습니다.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-white text-accent-wood px-8 py-3 rounded-full font-bold shadow-lg"
          >
            장터 구경하기 <ArrowUpRight size={18} />
          </motion.button>
        </div>
        
        <div className="relative z-10 w-full md:w-1/3">
          <div className="relative">
            <img 
              src="file:///C:/Users/admin/.gemini/antigravity/brain/a0bfca6a-5c1a-43e5-96be-bf77983223e2/ganghwa_local_food_table_1775596170585.png" 
              alt="Ganghwa Food" 
              className="rounded-2xl shadow-2xl rotate-3 transition-transform hover:rotate-0 duration-500"
            />
            <div className="absolute -bottom-4 -left-4 bg-accent-gold text-white p-4 rounded-xl shadow-xl">
              <span className="block text-2xl font-bold">15%</span>
              <span className="text-[10px] uppercase tracking-tighter">Tourist Discount</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShoppingCTA;
