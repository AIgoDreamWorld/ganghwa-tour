import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
        style={{ backgroundImage: `url('file:///C:/Users/admin/.gemini/antigravity/brain/a0bfca6a-5c1a-43e5-96be-bf77983223e2/ganghwa_hero_view_1775596138938.png')` }}
      >
        <div className="absolute inset-0 bg-black/30 backdrop-brightness-90"></div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-center px-6"
      >
        <p className="text-white/80 font-medium tracking-[0.2em] mb-4 uppercase text-sm">Open-Air Museum of Korea</p>
        <h2 className="text-5xl md:text-7xl text-white mb-6 leading-tight font-serif">
          역사의 숨결이 <br /> 머무는 곳, 강화
        </h2>
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block"
        >
          <button className="bg-accent-gold text-white px-8 py-4 rounded-full font-medium shadow-gold hover:bg-opacity-90 transition-all">
            여행 시작하기
          </button>
        </motion.div>
      </motion.div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/60 text-xs font-light tracking-widest uppercase">Scroll Down</span>
        <div className="w-[1px] h-12 bg-white/30 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48, 48] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-4 bg-accent-gold absolute top-0"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
