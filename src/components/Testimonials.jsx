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
    <section id="depoimentos" className="py-24 bg-[#f7f7f7] relative overflow-hidden">
      {/* Background Graphic Accent */}
      <div className="absolute top-10 left-10 text-gray-200 select-none pointer-events-none opacity-40">
        <Quote className="w-40 h-40 transform -rotate-12" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-[#8ECAE6]" />
            <span className="font-sans font-semibold text-xs tracking-widest text-[#8ECAE6] uppercase">Quem Compra Aprova</span>
            <span className="w-8 h-[1px] bg-[#8ECAE6]" />
          </div>
          <h2 className="font-montserrat font-bold text-3xl md:text-5xl uppercase tracking-tight text-black">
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
              className="bg-white p-8 md:p-10 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-xl transition-all duration-300 relative group"
            >
              {/* Top Accent bar on hover */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-transparent group-hover:bg-[#F4A261] transition-colors duration-300" />
              
              <div>
                {/* Rating stars */}
                <div className="flex gap-1 mb-6 text-[#F4A261]">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <h3 className="font-montserrat font-bold text-sm uppercase tracking-wider text-black mb-3">
                  "{item.tagline}"
                </h3>

                <p className="font-sans font-light text-xs md:text-sm text-black/70 leading-relaxed italic mb-8">
                  {item.review}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-gray-50 pt-6">
                <div>
                  <h4 className="font-montserrat font-bold text-xs uppercase tracking-wider text-black">
                    {item.name}
                  </h4>
                  <p className="font-sans text-[10px] text-black/40 uppercase tracking-widest mt-0.5">
                    {item.location}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#8ECAE6]/10 flex items-center justify-center">
                  <span className="font-montserrat font-bold text-xs text-[#8ECAE6]">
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
