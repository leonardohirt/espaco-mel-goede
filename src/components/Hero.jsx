import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const whatsappUrl = 'https://wa.me/5542999016077?text=Olá!%20Vi%20o%20site%20do%20brechó%20e%20gostaria%20de%20saber%20mais%20sobre%20as%20peças!';

  return (
    <section id="inicio" className="relative min-h-screen bg-[#FAF8F5] pt-24 pb-16 flex flex-col justify-between overflow-hidden">
      
      {/* Structural divider lines */}
      <div className="absolute top-0 left-[8%] w-[1px] h-full bg-black/[0.03] hidden lg:block -z-0" />
      <div className="absolute top-0 right-[35%] w-[1px] h-full bg-black/[0.03] hidden lg:block -z-0" />

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center flex-grow z-10 w-full">
        
        {/* Left Side: Editorial Typography & Copy (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          {/* Label Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="w-6 h-[1px] bg-[#F4A261]" />
            <span className="font-montserrat font-bold text-[9px] uppercase tracking-[0.25em] text-[#F4A261]">
              Moda Circular de Luxo • Curadoria Exclusiva
            </span>
          </motion.div>

          {/* Large Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-serif font-semibold text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.9] text-black mb-8"
          >
            Moda que <br />
            <span className="font-serif italic font-normal text-gray-400 lowercase text-stroke mr-3">combina</span>
            com você.
          </motion.h1>

          {/* Editorial Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-sans font-light text-sm md:text-base text-black/60 max-w-lg mb-12 leading-relaxed"
          >
            Nossas peças são únicas, garimpadas com amor e curadoria rigorosa. Um refúgio de estilo sustentável para quem valoriza a autenticidade de marcas incríveis com história.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 w-full justify-start items-center"
          >
            <a
              href="#destakes"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('destaques')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center justify-center gap-3 bg-black text-white hover:bg-[#F4A261] hover:text-white text-[10px] font-semibold uppercase tracking-[0.25em] px-8 py-5 w-full sm:w-auto transition-all duration-300 group shadow-md"
            >
              <span>Ver Coleção</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 border border-black/15 bg-white text-black text-[10px] font-semibold uppercase tracking-[0.25em] px-8 py-5 w-full sm:w-auto hover:bg-[#8ECAE6]/10 transition-all duration-300"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current text-[#25D366]" />
              <span>Falar no WhatsApp</span>
            </a>
          </motion.div>
        </div>

        {/* Right Side: Framed Portrait Image (5 cols) */}
        <motion.div 
          className="lg:col-span-5 relative flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1.2, ease: 'easeOut' }}
        >
          {/* Asymmetric Offset Borders (Very High-Fashion) */}
          <div className="absolute top-4 -left-4 w-full h-full border border-black/5 -z-10 max-w-[360px] lg:max-w-none" />
          <div className="absolute -bottom-4 right-4 w-full h-full border border-[#8ECAE6]/30 -z-10 max-w-[360px] lg:max-w-none" />
          
          {/* Portrait Container */}
          <div className="relative overflow-hidden aspect-[3/4] w-full max-w-[360px] lg:max-w-none shadow-2xl bg-white">
            <img 
              src="/hero-bg.jpg" 
              alt="Curadoria Espaço Mel Goede" 
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
            />
            {/* Soft Warm filter */}
            <div className="absolute inset-0 bg-[#F4A261]/5 mix-blend-multiply pointer-events-none" />
            
            {/* Monogram tag */}
            <div className="absolute top-6 left-6 bg-black text-white px-3 py-1 text-[8px] font-bold tracking-[0.25em] uppercase">
              VINTAGE NO.1
            </div>
          </div>
        </motion.div>

      </div>

      {/* Letreiro Marquee Infinito (Base of Hero) */}
      <div className="w-full bg-black text-white py-4 mt-12 border-y border-black overflow-hidden relative z-10 flex items-center select-none pointer-events-none">
        <div className="animate-marquee flex items-center gap-12 font-montserrat font-bold text-[10px] md:text-xs uppercase tracking-[0.3em]">
          <span>Curadoria de Luxo</span>
          <span className="text-[#F4A261]">•</span>
          <span>Peças Únicas com História</span>
          <span className="text-[#8ECAE6]">•</span>
          <span>Consumo Consciente</span>
          <span className="text-[#F4A261]">•</span>
          <span>Envios para Todo o Brasil</span>
          <span className="text-[#8ECAE6]">•</span>
          <span>Espaço Mel Goede Brechó</span>
          <span className="text-[#F4A261]">•</span>
          
          {/* Repeat for continuous loop */}
          <span>Curadoria de Luxo</span>
          <span className="text-[#F4A261]">•</span>
          <span>Peças Únicas com História</span>
          <span className="text-[#8ECAE6]">•</span>
          <span>Consumo Consciente</span>
          <span className="text-[#F4A261]">•</span>
          <span>Envios para Todo o Brasil</span>
          <span className="text-[#8ECAE6]">•</span>
          <span>Espaço Mel Goede Brechó</span>
          <span className="text-[#F4A261]">•</span>
        </div>
      </div>
      
    </section>
  );
};

export default Hero;
