import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="sobre" className="py-28 bg-[#FAF8F5] relative overflow-hidden">
      
      {/* Decorative vertical lines */}
      <div className="absolute top-0 left-[8%] w-[1px] h-full bg-black/[0.02] hidden lg:block -z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Number Header */}
        <div className="mb-16 flex items-baseline gap-4">
          <span className="font-serif italic text-4xl md:text-5xl text-gray-300">01</span>
          <div className="flex flex-col">
            <span className="font-montserrat font-bold text-[9px] tracking-[0.25em] text-[#8ECAE6] uppercase">
              Manifesto Circular
            </span>
            <span className="font-serif font-bold text-lg text-black uppercase tracking-wider mt-1">
              Sobre a Cocuradoria
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left: Image with custom frame styling (5 cols) */}
          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Artistic border offsets */}
            <div className="absolute top-6 -left-6 w-full h-full border border-black/5 -z-10" />
            <div className="absolute -bottom-6 right-6 w-full h-full border border-[#F4A261]/20 -z-10" />
            
            <div className="relative overflow-hidden aspect-square bg-[#f4f3f0] shadow-2xl">
              <img
                src="/boutique-about.jpg"
                alt="Espaço Mel Goede Brechó Boutique"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                loading="lazy"
              />
              {/* Soft overlay */}
              <div className="absolute inset-0 bg-black/[0.03]" />
            </div>

            {/* floating badge */}
            <div className="absolute bottom-6 left-6 bg-black text-white px-5 py-3 shadow-lg">
              <p className="font-serif italic text-xl leading-none text-[#F4A261]">100%</p>
              <p className="font-montserrat text-[8px] uppercase tracking-widest text-white/60 mt-1">Curado à mão</p>
            </div>
          </motion.div>

          {/* Right: Content (7 cols) */}
          <motion.div 
            className="lg:col-span-7 flex flex-col justify-center text-left"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-black mb-8 leading-tight">
              Moda consciente, <br />
              estilo com <span className="font-serif italic font-normal text-gray-500 lowercase text-stroke">história</span>.
            </h2>

            <div className="font-sans text-sm md:text-base text-black/75 space-y-6 leading-relaxed font-light">
              <p>
                O <strong className="font-semibold text-black">Espaço Mel Goede Brechó</strong> nasceu da paixão pelo consumo consciente e pela beleza singular de peças vintage e contemporâneas. Acreditamos que a moda não é descartável; ela é cíclica, cheia de memórias e capaz de se reinventar.
              </p>
              <p>
                Nossa fundadora, <strong className="font-semibold text-black">Mel Goede</strong>, realiza uma curadoria rigorosa e apaixonada, selecionando pessoalmente roupas, calçados e acessórios de marcas renomadas e designs autorais. Cada peça é higienizada, inspecionada e preparada com todo o carinho para encontrar um novo lar.
              </p>
              <p>
                Localizada no coração de Guarapuava, PR, nossa loja física é um ponto de encontro para quem ama a exclusividade. E para que todos tenham acesso a esses achados especiais, enviamos nossa curadoria impecável para todo o Brasil.
              </p>
            </div>

            {/* Handwritten Signature (Very Unique!) */}
            <div className="mt-8">
              <p className="font-cursive text-3xl md:text-4xl text-[#F4A261] rotate-[-2deg] transform origin-left">
                Mel Goede
              </p>
              <p className="font-montserrat text-[8px] uppercase tracking-widest text-black/40 mt-1">
                Fundadora & Curadora
              </p>
            </div>

            {/* Core Values grid */}
            <div className="grid grid-cols-2 gap-8 mt-12 pt-8 border-t border-black/5">
              <div>
                <h4 className="font-montserrat font-bold text-[10px] uppercase tracking-wider text-black">Peças Únicas</h4>
                <p className="font-sans text-xs text-black/60 mt-1 leading-relaxed">Nenhum guarda-roupa será igual ao seu. Roupas com alma e exclusividade.</p>
              </div>
              <div>
                <h4 className="font-montserrat font-bold text-[10px] uppercase tracking-wider text-black">Sustentabilidade</h4>
                <p className="font-sans text-xs text-black/60 mt-1 leading-relaxed">Ao escolher o brechó, você poupa recursos do planeta e apoia a moda circular.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
