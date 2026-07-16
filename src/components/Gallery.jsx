import React, { useState } from 'react';
import { MessageCircle, X, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery = () => {
  const [activeImage, setActiveImage] = useState(null);

  const galleryItems = [
    {
      id: 1,
      image: '/look1.jpg',
      title: 'Conjunto de Linho Alfaiataria',
      category: 'Roupas',
      aspect: 'aspect-[3/4]',
      rotation: 'rotate-1 hover:rotate-0',
      offsetY: 'lg:translate-y-0',
      curatorNote: 'Nota da Mel: Linho puro e acabamento primoroso. Veste incrivelmente bem para composições chiques e frescas.',
      whatsappMessage: 'Olá! Amei o Conjunto de Linho Alfaiataria da vitrine do site e gostaria de saber as medidas!',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop',
      title: 'Suéter de Lã Yellow Chic',
      category: 'Novidades',
      aspect: 'aspect-[3/5]',
      rotation: '-rotate-1 hover:rotate-0',
      offsetY: 'lg:translate-y-8',
      curatorNote: 'Nota da Mel: Trico denso de ponto trabalhado. O amarelo perfeito para aquecer e iluminar dias frios.',
      whatsappMessage: 'Olá! Gostaria de saber mais informações sobre o Suéter de Lã Yellow Chic da vitrine!',
    },
    {
      id: 3,
      image: '/look2.jpg',
      title: 'Bolsa Vintage Couro Caramelo',
      category: 'Acessórios',
      aspect: 'aspect-square',
      rotation: 'rotate-2 hover:rotate-0',
      offsetY: 'lg:-translate-y-4',
      curatorNote: 'Nota da Mel: Peça rara garimpada com metais dourados originais conservados. Couro macio e atemporal.',
      whatsappMessage: 'Olá! Vi a Bolsa Vintage Couro Caramelo no site e gostaria de ver fotos internas da peça.',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop',
      title: 'Trench Coat Clássico Bege',
      category: 'Roupas',
      aspect: 'aspect-[3/4]',
      rotation: '-rotate-2 hover:rotate-0',
      offsetY: 'lg:translate-y-4',
      curatorNote: 'Nota da Mel: Aquela peça essencial de inverno. Forro xadrez elegante e modelagem estruturada marcante.',
      whatsappMessage: 'Olá! Gostaria de saber o valor e tamanho do Trench Coat Clássico Bege que vi no site.',
    },
    {
      id: 5,
      image: '/calcados.jpg',
      title: 'Bota Couro Nobuck Cano Curto',
      category: 'Calçados',
      aspect: 'aspect-[3/4]',
      rotation: 'rotate-1 hover:rotate-0',
      offsetY: 'lg:-translate-y-8',
      curatorNote: 'Nota da Mel: Um couro aveludado super macio. Solado robusto em ótimo estado. Tamanho 37.',
      whatsappMessage: 'Olá! Gostaria de saber se a Bota Couro Nobuck Cano Curto ainda está disponível e qual a numeração.',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop',
      title: 'Vestido Midi Terracota Rústico',
      category: 'Roupas',
      aspect: 'aspect-[2/3]',
      rotation: '-rotate-1 hover:rotate-0',
      offsetY: 'lg:translate-y-12',
      curatorNote: 'Nota da Mel: A cor terracota é super tendência. Caimento fluido, ideal para looks com rasteiras ou botas.',
      whatsappMessage: 'Olá! Gostaria de saber o tecido e preço do Vestido Midi Terracota Rústico da vitrine do site!',
    },
    {
      id: 7,
      image: '/acessorios.jpg',
      title: 'Óculos Garimpo Retro & Joias',
      category: 'Acessórios',
      aspect: 'aspect-square',
      rotation: 'rotate-2 hover:rotate-0',
      offsetY: 'lg:-translate-y-6',
      curatorNote: 'Nota da Mel: Uma seleção garimpada de anéis e óculos anos 70 para adicionar personalidade ao visual.',
      whatsappMessage: 'Olá! Gostaria de saber detalhes das peças que aparecem no destaque de Óculos Garimpo Retro e Joias!',
    },
    {
      id: 8,
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop',
      title: 'Lenço de Seda Estampa Vintage',
      category: 'Acessórios',
      aspect: 'aspect-[3/4]',
      rotation: '-rotate-2 hover:rotate-0',
      offsetY: 'lg:translate-y-6',
      curatorNote: 'Nota da Mel: Seda legítima. Perfeito para usar no pescoço, amarrado na bolsa ou como detalhe no cabelo.',
      whatsappMessage: 'Olá! Amei o Lenço de Seda Estampa Vintage da vitrine digital. Ele está disponível?',
    },
  ];

  const getWhatsAppUrl = (message) => {
    const phoneNumber = '5542999016077';
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="vitrine" className="py-28 bg-[#FAF8F5] relative overflow-hidden">
      
      {/* Decorative vertical lines */}
      <div className="absolute top-0 right-[35%] w-[1px] h-full bg-black/[0.02] hidden lg:block -z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <div>
            <div className="flex items-baseline gap-4 mb-4">
              <span className="font-serif italic text-4xl md:text-5xl text-gray-300">03</span>
              <div className="flex flex-col">
                <span className="font-montserrat font-bold text-[9px] tracking-[0.25em] text-[#8ECAE6] uppercase">
                  Lookbook Curado
                </span>
                <span className="font-serif font-bold text-lg text-black uppercase tracking-wider mt-1">
                  Vitrine de Looks
                </span>
              </div>
            </div>
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-black">
              Nossa Vitrine Digital
            </h2>
          </div>
          <p className="font-sans font-light text-sm text-black/60 max-w-sm leading-relaxed">
            Explore nossa colagem de achados exclusivos. Toque em qualquer imagem para ampliar e ler a nota de curadoria.
          </p>
        </div>

        {/* Collage Layout using Tailwind masonry columns and rotation classes */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8 pb-12">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className={`break-inside-avoid relative bg-white p-3 shadow-md hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 cursor-pointer border border-black/[0.03] ${item.rotation} ${item.offsetY}`}
              onClick={() => setActiveImage(item)}
            >
              {/* Image Frame */}
              <div className={`${item.aspect} w-full overflow-hidden bg-gray-50`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>

              {/* Photo Caption Label (Like a physical catalog) */}
              <div className="mt-4 pt-3 border-t border-black/[0.05] flex justify-between items-center">
                <div>
                  <span className="text-[8px] uppercase tracking-wider text-[#F4A261] font-bold">
                    {item.category}
                  </span>
                  <h3 className="font-serif font-bold text-xs text-black uppercase tracking-wider mt-0.5">
                    {item.title}
                  </h3>
                </div>
                <div className="bg-[#8ECAE6]/10 p-1.5 rounded-full flex items-center justify-center">
                  <Maximize2 className="w-3 h-3 text-black/60" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 md:p-10"
              onClick={() => setActiveImage(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="bg-[#FAF8F5] max-w-4xl w-full max-h-[90vh] md:max-h-[85vh] flex flex-col md:flex-row overflow-hidden shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveImage(null)}
                  className="absolute top-4 right-4 z-20 bg-black text-white p-2 hover:bg-[#F4A261] transition-colors"
                  aria-label="Fechar"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Left: Image Container */}
                <div className="flex-1 bg-[#f4f3f0] flex items-center justify-center overflow-hidden aspect-[4/3] md:aspect-auto md:max-h-full">
                  <img
                    src={activeImage.image}
                    alt={activeImage.title}
                    className="w-full h-full object-cover max-h-[50vh] md:max-h-full"
                  />
                </div>

                {/* Right: Info details */}
                <div className="p-8 md:p-12 w-full md:w-[360px] flex flex-col justify-between bg-white border-l border-black/5">
                  <div>
                    <span className="font-montserrat font-bold text-[9px] tracking-widest text-[#F4A261] uppercase">
                      {activeImage.category}
                    </span>
                    <h3 className="font-serif font-bold text-2xl uppercase tracking-tight text-black mt-2 mb-4 leading-tight">
                      {activeImage.title}
                    </h3>
                    <p className="font-sans font-light text-xs text-black/60 leading-relaxed mb-6">
                      Este é um achado exclusivo do brechó. Como cada peça possui sua própria história e marca, trabalhamos com tamanho único para cada garimpo.
                    </p>
                    
                    {/* Handwritten Curator's Notes on Lightbox */}
                    <div className="bg-[#FAF8F5] p-5 border-l-2 border-[#8ECAE6] mb-8 relative">
                      <span className="absolute -top-3 left-4 bg-white px-2 py-0.5 border border-black/5 text-[8px] font-bold uppercase tracking-wider text-gray-500">
                        Notas da Mel
                      </span>
                      <p className="font-cursive text-xl text-gray-700 leading-snug mt-1">
                        "{activeImage.curatorNote.split('Nota da Mel: ')[1]}"
                      </p>
                    </div>
                  </div>

                  <a
                    href={getWhatsAppUrl(activeImage.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-black hover:bg-[#F4A261] text-white hover:text-black font-semibold text-[10px] uppercase tracking-widest py-4 w-full transition-all duration-300"
                  >
                    <MessageCircle className="w-4 h-4 fill-current text-[#25D366]" />
                    <span>Perguntar Medidas</span>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;
