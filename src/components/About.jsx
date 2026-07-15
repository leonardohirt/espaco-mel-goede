import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-[#ffffff] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left: Image with custom frame styling */}
          <motion.div 
            className="lg:col-span-6 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Background design elements */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-[#8ECAE6] -z-10 hidden sm:block" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-[#F4A261] -z-10 hidden sm:block" />
            
            <div className="relative overflow-hidden aspect-[4/3] sm:aspect-square bg-gray-100 shadow-2xl">
              <img
                src="/boutique-about.jpg"
                alt="Espaço Mel Goede Brechó Boutique"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/5" />
            </div>

            {/* floating badge */}
            <div className="absolute bottom-6 left-6 bg-black text-white px-6 py-4 shadow-xl">
              <p className="font-montserrat font-bold text-2xl leading-none">100%</p>
              <p className="font-sans text-[9px] uppercase tracking-widest text-white/70 mt-1">Curadoria Manual</p>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div 
            className="lg:col-span-6 flex flex-col justify-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-[#F4A261]" />
              <span className="font-sans font-semibold text-xs tracking-widest text-[#F4A261] uppercase">Nossa História</span>
            </div>

            <h2 className="font-montserrat font-bold text-3xl md:text-5xl uppercase tracking-tight text-black mb-8 leading-tight">
              Moda Consciente, <br />
              <span className="font-serif italic font-normal text-gray-500 lowercase text-stroke">estilo</span> com história
            </h2>

            <div className="font-sans text-sm md:text-base text-black/70 space-y-6 leading-relaxed font-light">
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

            {/* Core Values grid */}
            <div className="grid grid-cols-2 gap-6 mt-10 pt-8 border-t border-gray-100">
              <div>
                <h4 className="font-montserrat font-bold text-xs uppercase tracking-wider text-black">Peças Únicas</h4>
                <p className="font-sans text-xs text-black/60 mt-1">Nenhum guarda-roupa será igual ao seu. Roupas com alma e exclusividade.</p>
              </div>
              <div>
                <h4 className="font-montserrat font-bold text-xs uppercase tracking-wider text-black">Sustentabilidade</h4>
                <p className="font-sans text-xs text-black/60 mt-1">Ao escolher o brechó, você poupa recursos do planeta e apoia a moda circular.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
