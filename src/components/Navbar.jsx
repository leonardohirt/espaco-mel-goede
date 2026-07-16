import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Destaques', href: '#destaques' },
    { name: 'Vitrine', href: '#vitrine' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Contato', href: '#contato' },
  ];

  const whatsappUrl = 'https://wa.me/5542999016077?text=Olá!%20Vi%20o%20site%20e%20gostaria%20de%20conversar.';

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        isScrolled 
          ? 'glass-nav py-3 border-b border-black/5 shadow-sm' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Monogram Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 overflow-hidden rounded-full border border-black/5 transition-transform duration-300 group-hover:scale-105 bg-white flex items-center justify-center p-0.5">
            <img 
              src="/logo.jpg" 
              alt="Espaço Mel Goede Logo" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="flex flex-col">
            <span className="font-montserrat font-bold text-xs tracking-[0.3em] uppercase text-black leading-none">
              ESPAÇO MEL GOEDE
            </span>
            <span className="font-serif italic text-[9px] text-gray-500 tracking-wider mt-0.5">
              Curadoria de Brechó
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-montserrat font-medium text-[10px] tracking-[0.2em] uppercase text-black/70 hover:text-black transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[#F4A261] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Social Icons */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href="https://www.instagram.com/espacomelgoede.brecho/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black/60 hover:text-[#F4A261] hover:scale-105 transition-all duration-300"
            aria-label="Instagram"
          >
            <Instagram className="w-4 h-4" />
          </a>
          
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-black/15 text-[10px] font-semibold uppercase tracking-[0.2em] px-4 py-2 hover:bg-black hover:text-white transition-all duration-300"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-current text-[#25D366]" />
            <span>Falar</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-black focus:outline-none"
          aria-label="Menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-[#FAF8F5] border-b border-black/5 shadow-xl py-8 px-8 flex flex-col gap-6 lg:hidden"
          >
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-montserrat font-bold text-xs tracking-[0.15em] uppercase text-black/80 hover:text-black py-1 border-b border-black/[0.03]"
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-black/5">
              <a
                href="https://www.instagram.com/espacomelgoede.brecho/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-black/70 font-medium text-xs tracking-wider"
              >
                <Instagram className="w-4 h-4 text-[#F4A261]" />
                <span>@espacomelgoede.brecho</span>
              </a>
              
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-black text-white text-[10px] font-semibold uppercase tracking-[0.15em] px-4 py-2"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current text-[#8ECAE6]" />
                <span>Conversar</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
