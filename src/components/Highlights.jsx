import React from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Highlights = () => {
  const highlightsData = [
    {
      id: 'roupas',
      title: 'Roupas',
      description: 'De casacos vintage a vestidos fluidos. Alfaiataria e curadoria impecável de tecidos nobres.',
      curatorNote: 'Nota da Mel: Alfaiataria clássica de tecidos puros, garimpos que duram uma vida inteira.',
      image: '/roupas.jpg',
      whatsappMessage: 'Olá! Vi a seção de Roupas no site do brechó e gostaria de receber fotos das novidades no meu tamanho!',
    },
    {
      id: 'calcados',
      title: 'Calçados',
      description: 'Botas de couro legítimo, scarpins clássicos e tênis selecionados com pouquíssimo uso.',
      curatorNote: 'Nota da Mel: Marcas selecionadas e couro de altíssima qualidade em estado de novo.',
      image: '/calcados.jpg',
      whatsappMessage: 'Olá! Vi a seção de Calçados no site do brechó e gostaria de saber os calçados disponíveis!',
    },
    {
      id: 'acessorios',
      title: 'Acessórios',
      description: 'Bolsas de couro, óculos retro e semijoias que dão o toque final e sofisticado a qualquer look.',
      curatorNote: 'Nota da Mel: O detalhe dourado ou óculos vintage que transforma qualquer composição.',
      image: '/acessorios.jpg',
      whatsappMessage: 'Olá! Vi a seção de Acessórios no site do brechó e gostaria de ver as peças que estão disponíveis!',
    },
    {
      id: 'novidades',
      title: 'Novidades',
      description: 'Garimpos fresquinhos recém-adicionados ao nosso acervo. Peças únicas que voam rápido!',
      curatorNote: 'Nota da Mel: Achados selecionados esta semana que acabam de entrar na vitrine!',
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
    <section id="destaques" className="py-28 bg-[#FAF8F5] border-y border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div>
            <div className="flex items-baseline gap-4 mb-4">
              <span className="font-serif italic text-4xl md:text-5xl text-gray-300">02</span>
              <div className="flex flex-col">
                <span className="font-montserrat font-bold text-[9px] tracking-[0.25em] text-[#F4A261] uppercase">
                  Seleção Especial
                </span>
                <span className="font-serif font-bold text-lg text-black uppercase tracking-wider mt-1">
                  Categorias Principais
                </span>
              </div>
            </div>
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-black">
              Os Destaques do Acervo
            </h2>
          </div>
          <p className="font-sans font-light text-sm text-black/60 max-w-sm leading-relaxed">
            Como cada achado é único, nossa vitrine se renova constantemente. Toque no item desejado para falar conosco e garantir o seu garimpo pelo WhatsApp.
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
              className="bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-black/[0.04] flex flex-col group h-full relative"
            >
              {/* Image Container with zoom-on-hover */}
              <div className="relative overflow-hidden aspect-[3/4] bg-gray-50">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Visual filter overlay */}
                <div className="absolute inset-0 bg-[#F4A261]/5 mix-blend-multiply opacity-50 pointer-events-none" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-all duration-300" />
                
                {/* Floating WhatsApp Action Button */}
                <a
                  href={getWhatsAppUrl(item.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 bg-white hover:bg-black hover:text-white text-black p-3.5 rounded-full shadow-lg transition-colors duration-300 flex items-center justify-center translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all z-20"
                  aria-label={`Ver ${item.title}`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="font-montserrat text-[8px] uppercase tracking-widest text-[#F4A261] font-bold">
                    Garimpo Curado
                  </span>
                  
                  <h3 className="font-serif font-bold text-xl text-black mt-1 mb-3">
                    {item.title}
                  </h3>
                  
                  <p className="font-sans font-light text-xs text-black/60 leading-relaxed mb-4">
                    {item.description}
                  </p>
                  
                  {/* Handwritten Curator's Note */}
                  <div className="bg-[#FAF8F5] p-3 border-l border-[#8ECAE6] mt-4">
                    <p className="font-cursive text-lg text-gray-600 leading-tight">
                      {item.curatorNote}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-black/5">
                  <a
                    href={getWhatsAppUrl(item.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-black hover:text-[#F4A261] transition-colors group/link"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current text-[#25D366]" />
                    <span>Perguntar no WhatsApp</span>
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
