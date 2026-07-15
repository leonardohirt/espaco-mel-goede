import React from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Highlights = () => {
  const highlightsData = [
    {
      id: 'roupas',
      title: 'Roupas',
      description: 'De casacos vintage a vestidos fluidos. Alfaiataria e curadoria impecável de tecidos nobres.',
      image: '/roupas.jpg',
      whatsappMessage: 'Olá! Vi a seção de Roupas no site do brechó e gostaria de receber fotos das novidades no meu tamanho!',
    },
    {
      id: 'calcados',
      title: 'Calçados',
      description: 'Botas de couro legítimo, scarpins clássicos e tênis selecionados com pouquíssimo uso.',
      image: '/calcados.jpg',
      whatsappMessage: 'Olá! Vi a seção de Calçados no site do brechó e gostaria de saber os calçados disponíveis!',
    },
    {
      id: 'acessorios',
      title: 'Acessórios',
      description: 'Bolsas de couro, óculos retro e semijoias que dão o toque final e sofisticado a qualquer look.',
      image: '/acessorios.jpg',
      whatsappMessage: 'Olá! Vi a seção de Acessórios no site do brechó e gostaria de ver as peças que estão disponíveis!',
    },
    {
      id: 'novidades',
      title: 'Novidades',
      description: 'Garimpos fresquinhos recém-adicionados ao nosso acervo. Peças únicas que voam rápido!',
      image: '/novidades.jpg',
      whatsappMessage: 'Olá! Gostaria de ver as Novidades que acabaram de chegar na vitrine do Espaço Mel Goede Brechó!',
    },
  ];

  const getWhatsAppUrl = (message) => {
    const phoneNumber = '5542999016077';
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    },
  };

  return (
    <section id="destaques" className="py-24 bg-[#f7f7f7] border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-[#8ECAE6]" />
              <span className="font-sans font-semibold text-xs tracking-widest text-[#8ECAE6] uppercase">Achados Exclusivos</span>
            </div>
            <h2 className="font-montserrat font-bold text-3xl md:text-5xl uppercase tracking-tight text-black">
              Categorias em Destaque
            </h2>
          </div>
          <p className="font-sans font-light text-sm md:text-base text-black/60 max-w-sm leading-relaxed">
            Como nossas peças são únicas, nossa vitrine se renova constantemente. Toque no item desejado para falar conosco e garantir o seu achado pelo WhatsApp.
          </p>
        </div>

        {/* Highlights Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {highlightsData.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className="bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col group h-full"
            >
              {/* Image Container with zoom-on-hover */}
              <div className="relative overflow-hidden aspect-[3/4] bg-gray-200">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Visual Accent top border/effect */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-all duration-300" />
                
                {/* Floating WhatsApp Action Button */}
                <a
                  href={getWhatsAppUrl(item.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 bg-white hover:bg-black hover:text-white text-black p-3 rounded-full shadow-lg transition-colors duration-300 flex items-center justify-center translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all"
                  aria-label={`Ver ${item.title}`}
                >
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  {/* Decorative tag */}
                  <span className="font-sans text-[9px] uppercase tracking-widest text-[#F4A261] font-semibold">
                    Garimpo Curado
                  </span>
                  
                  <h3 className="font-montserrat font-bold text-lg uppercase tracking-wider text-black mt-1 mb-2">
                    {item.title}
                  </h3>
                  
                  <p className="font-sans font-light text-xs text-black/60 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-50">
                  <a
                    href={getWhatsAppUrl(item.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-black hover:text-[#F4A261] transition-colors group/link"
                  >
                    <MessageCircle className="w-4 h-4 fill-current text-[#8ECAE6]" />
                    <span>Ver no WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Highlights;
