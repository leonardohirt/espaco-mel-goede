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
      whatsappMessage: 'Olá! Amei o Conjunto de Linho Alfaiataria da vitrine do site e gostaria de saber as medidas!',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop',
      title: 'Suéter de Lã Yellow Chic',
      category: 'Novidades',
      aspect: 'aspect-[3/5]',
      whatsappMessage: 'Olá! Gostaria de saber mais informações sobre o Suéter de Lã Yellow Chic da vitrine!',
    },
    {
      id: 3,
      image: '/look2.jpg',
      title: 'Bolsa Vintage Couro Caramelo',
      category: 'Acessórios',
      aspect: 'aspect-square',
      whatsappMessage: 'Olá! Vi a Bolsa Vintage Couro Caramelo no site e gostaria de ver fotos internas da peça.',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop',
      title: 'Trench Coat Clássico Bege',
      category: 'Roupas',
      aspect: 'aspect-[3/4]',
      whatsappMessage: 'Olá! Gostaria de saber o valor e tamanho do Trench Coat Clássico Bege que vi no site.',
    },
    {
      id: 5,
      image: '/calcados.jpg',
      title: 'Bota Couro Nobuck Cano Curto',
      category: 'Calçados',
      aspect: 'aspect-[3/4]',
      whatsappMessage: 'Olá! Gostaria de saber se a Bota Couro Nobuck Cano Curto ainda está disponível e qual a numeração.',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop',
      title: 'Vestido Midi Terracota Rústico',
      category: 'Roupas',
      aspect: 'aspect-[2/3]',
      whatsappMessage: 'Olá! Gostaria de saber o tecido e preço do Vestido Midi Terracota Rústico da vitrine do site!',
    },
    {
      id: 7,
      image: '/acessorios.jpg',
      title: 'Óculos Garimpo Retro & Joias',
      category: 'Acessórios',
      aspect: 'aspect-square',
      whatsappMessage: 'Olá! Gostaria de saber detalhes das peças que aparecem no destaque de Óculos Garimpo Retro e Joias!',
    },
    {
      id: 8,
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop',
      title: 'Lenço de Seda Estampa Vintage',
      category: 'Acessórios',
      aspect: 'aspect-[3/4]',
      whatsappMessage: 'Olá! Amei o Lenço de Seda Estampa Vintage da vitrine digital. Ele está disponível?',
    },
  ];

  const getWhatsAppUrl = (message) => {
    const phoneNumber = '5542999016077';
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="vitrine" className="py-24 bg-[#ffffff]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-[#F4A261]" />
            <span className="font-sans font-semibold text-xs tracking-widest text-[#F4A261] uppercase">Lookbook Curado</span>
            <span className="w-8 h-[1px] bg-[#F4A261]" />
          </div>
          <h2 className="font-montserrat font-bold text-3xl md:text-5xl uppercase tracking-tight text-black mb-4">
            Vitrine Digital
          </h2>
          <p className="font-sans font-light text-sm text-black/60 leading-relaxed">
            Nossos garimpos mais recentes. Toque na imagem para ampliar os detalhes e, se gostar de algo, fale conosco pelo WhatsApp! Por serem peças únicas, os estoques não são repostos.
          </p>
        </div>

        {/* Masonry Layout with Tailwind columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="break-inside-avoid relative overflow-hidden group cursor-pointer border border-gray-100 bg-gray-50 transition-all duration-300"
              onClick={() => setActiveImage(item)}
            >
              {/* Image with zoom effect */}
              <div className={`${item.aspect} w-full overflow-hidden`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 z-10">
                <div className="flex justify-end">
                  <div className="bg-white/10 backdrop-blur-md p-2 rounded-full border border-white/20">
                    <Maximize2 className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#8ECAE6] font-semibold">
                    {item.category}
                  </span>
                  <h3 className="font-montserrat font-semibold text-sm text-white uppercase tracking-wider mt-1 mb-3">
                    {item.title}
                  </h3>
                  <div className="inline-flex items-center gap-2 bg-white text-black px-4 py-2 text-[10px] font-semibold uppercase tracking-wider">
                    <MessageCircle className="w-3.5 h-3.5 fill-current text-[#25D366]" />
                    <span>Eu Quero!</span>
                  </div>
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
                className="bg-white max-w-4xl w-full max-h-[90vh] md:max-h-[85vh] flex flex-col md:flex-row overflow-hidden shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveImage(null)}
                  className="absolute top-4 right-4 z-20 bg-black text-white p-2 rounded-full hover:bg-[#F4A261] transition-colors"
                  aria-label="Fechar galeria"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Left: Image Container */}
                <div className="flex-1 bg-black flex items-center justify-center overflow-hidden aspect-[4/3] md:aspect-auto md:max-h-full">
                  <img
                    src={activeImage.image}
                    alt={activeImage.title}
                    className="w-full h-full object-cover max-h-[50vh] md:max-h-full"
                  />
                </div>

                {/* Right: Info details */}
                <div className="p-8 md:p-12 w-full md:w-[350px] flex flex-col justify-between bg-white">
                  <div>
                    <span className="font-sans font-semibold text-xs tracking-widest text-[#F4A261] uppercase">
                      {activeImage.category}
                    </span>
                    <h3 className="font-montserrat font-bold text-2xl uppercase tracking-tight text-black mt-2 mb-4 leading-tight">
                      {activeImage.title}
                    </h3>
                    <p className="font-sans font-light text-xs text-black/60 leading-relaxed mb-6">
                      Este é um item exclusivo do nosso acervo. Como trabalhamos com peças vintage e curadorias únicas, cada modelo possui tamanho único. Entre em contato para confirmar as medidas!
                    </p>
                    
                    <div className="bg-[#f7f7f7] p-4 border-l-2 border-[#8ECAE6] mb-8">
                      <p className="font-sans text-[11px] text-black/70 italic leading-relaxed">
                        "Curadoria premium: peças selecionadas a dedo, higienizadas e prontas para vestir."
                      </p>
                    </div>
                  </div>

                  <a
                    href={getWhatsAppUrl(activeImage.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-black hover:bg-[#F4A261] text-white hover:text-black font-semibold text-xs uppercase tracking-widest py-4 w-full transition-all duration-300"
                  >
                    <MessageCircle className="w-4 h-4 fill-current text-[#25D366]" />
                    <span>Perguntar Disponibilidade</span>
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
