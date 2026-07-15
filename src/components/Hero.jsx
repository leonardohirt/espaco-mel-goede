import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const whatsappUrl = 'https://wa.me/5542999016077?text=Olá!%20Vi%20o%20site%20do%20brechó%20e%20gostaria%20de%20saber%20mais%20sobre%20as%20peças!';

  return (
    <section id="inicio" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Zoom & Fade in */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: 'url("/hero-bg.jpg")' }}
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
      />
      
      {/* Overlay - elegant black mist with gradient to bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#121212] z-10" />

      {/* Floating abstract decorative text */}
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 select-none pointer-events-none w-full hidden md:block text-center z-0">
        <h2 className="text-stroke-white text-[8rem] font-bold uppercase tracking-[0.2em] opacity-10">
          UNIQUE PIECES
        </h2>
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-20 text-white flex flex-col items-center">
        {/* Top Badges / Taglines */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex items-center gap-3 mb-6 bg-white/10 backdrop-blur-md px-4 py-2 border border-white/20 rounded-full"
        >
          <span className="w-2 h-2 rounded-full bg-[#F4A261] animate-pulse" />
          <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.25em] text-white">
            Curadoria Premium • Envio para todo o Brasil
          </span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="font-montserrat font-extrabold text-4xl md:text-7xl uppercase tracking-tight leading-none mb-6 max-w-3xl"
        >
          Moda que <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8ECAE6] to-[#F4A261]">
            combina com você
          </span>
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="font-sans font-light text-sm md:text-lg text-white/80 max-w-xl mb-10 leading-relaxed"
        >
          Descubra nossa coleção exclusiva de peças únicas de brechó, selecionadas a dedo para trazer sofisticação, estilo e sustentabilidade para o seu guarda-roupa.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center"
        >
          <a
            href="#destaques"
            className="flex items-center justify-center gap-2 bg-white text-black font-semibold text-xs uppercase tracking-widest px-8 py-4 w-full sm:w-auto hover:bg-[#F4A261] hover:text-white transition-all duration-300 group shadow-lg"
          >
            <span>Ver Coleção</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border border-white/40 bg-white/5 backdrop-blur-sm text-white font-semibold text-xs uppercase tracking-widest px-8 py-4 w-full sm:w-auto hover:bg-white hover:text-black transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4 fill-current text-[#8ECAE6]" />
            <span>Falar no WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
