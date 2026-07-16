import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Mariana Santos',
      location: 'Curitiba / PR',
      tagline: 'Melhor brechó do Paraná!',
      review: 'Fiquei impressionada com o estado das peças. Comprei um trench coat e ele parecia novo de loja, super cheiroso e bem embalado. O atendimento no WhatsApp foi rápido e super prestativo com as medidas. Recomendo muito!',
      rating: 5,
    },
    {
      id: 2,
      name: 'Camila Borges',
      location: 'Guarapuava / PR',
      tagline: 'Curadoria impecável',
      review: 'Sou cliente assídua da loja física em Guarapuava. A Mel tem um olho incrível para garimpos! Sempre encontro peças de marcas ótimas por preços super justos. É o meu lugar favorito para montar looks autênticos.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Isadora Lima',
      location: 'São Paulo / SP',
      tagline: 'Envio rápido e seguro',
      review: 'Moro em SP e compro sempre pelos lançamentos do Instagram. O envio para fora do Paraná é muito prático e as peças chegam impecáveis. É maravilhoso apoiar a moda circular com esse nível de curadoria e profissionalismo.',
      rating: 5,
    },
  ];

  return (
    <section id="depoimentos" className="py-28 bg-[#FAF8F5] relative overflow-hidden border-t border-black/5">
      
      {/* Decorative vertical lines */}
      <div className="absolute top-0 left-[8%] w-[1px] h-full bg-black/[0.02] hidden lg:block -z-0" />

      {/* Background quote emblem */}
      <div className="absolute top-12 left-12 text-gray-200/50 select-none pointer-events-none opacity-20 hidden lg:block">
        <Quote className="w-56 h-56 transform -rotate-12" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="flex items-baseline justify-center gap-4 mb-4">
            <span className="font-serif italic text-4xl md:text-5xl text-gray-300">04</span>
            <div className="flex flex-col text-left">
              <span className="font-montserrat font-bold text-[9px] tracking-[0.25em] text-[#8ECAE6] uppercase">
                Voz das Clientes
              </span>
              <span className="font-serif font-bold text-lg text-black uppercase tracking-wider mt-1">
                Depoimentos Reais
              </span>
            </div>
          </div>
          
          <h2 className="font-serif font-bold text-4xl md:text-6xl text-black">
            Opinião das Nossas Clientes
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: idx * 0.15 }}
              className="bg-white p-10 shadow-sm border border-black/5 flex flex-col justify-between hover:shadow-xl transition-all duration-300 relative group"
            >
              {/* Fine artistic orange indicator */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-transparent group-hover:bg-[#F4A261] transition-colors duration-300" />
              
              <div>
                {/* Rating stars */}
                <div className="flex gap-1 mb-8 text-[#F4A261]">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                <h3 className="font-serif font-bold text-lg text-black mb-4">
                  "{item.tagline}"
                </h3>

                <p className="font-sans font-light text-xs md:text-sm text-black/75 leading-relaxed italic mb-8">
                  {item.review}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-black/5 pt-6">
                <div>
                  <h4 className="font-montserrat font-bold text-xs uppercase tracking-wider text-black">
                    {item.name}
                  </h4>
                  <p className="font-sans text-[9px] text-black/40 uppercase tracking-widest mt-1">
                    {item.location}
                  </p>
                </div>
                
                {/* Circle Initial Monogram */}
                <div className="w-8 h-8 rounded-full bg-[#8ECAE6]/10 flex items-center justify-center border border-[#8ECAE6]/20">
                  <span className="font-serif italic text-xs font-semibold text-black/60">
                    {item.name[0]}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
