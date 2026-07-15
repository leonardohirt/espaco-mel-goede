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

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const whatsappUrl = 'https://wa.me/5542999016077?text=Olá!%20Vi%20o%20site%20e%20gostaria%20de%20conversar.';

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        isScrolled 
          ? 'glass-nav py-3 border-b border-[#121212]/5 shadow-sm' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo Monogram */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 overflow-hidden rounded-full border border-black/10 transition-transform duration-300 group-hover:scale-105 bg-white flex items-center justify-center">
            <img 
              src="/logo.jpg" 
              alt="Espaço Mel Goede" 
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
          <span className="font-montserrat font-bold text-sm tracking-[0.25em] uppercase text-black">
            ESPAÇO MEL GOEDE
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-sans font-medium text-xs tracking-widest uppercase text-black/70 hover:text-black transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[#F4A261] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Social Icons Desktop */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="https://www.instagram.com/espacomelgoede.brecho/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black/70 hover:text-black hover:scale-110 transition-all duration-300"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-black text-xs font-semibold uppercase tracking-wider px-4 py-2 hover:bg-black hover:text-white transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-black focus:outline-none"
          aria-label="Alternar Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl py-6 px-6 flex flex-col gap-6 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="font-sans font-semibold text-sm tracking-wider uppercase text-black/80 hover:text-black py-2 transition-colors border-b border-gray-50"
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <a
                href="https://www.instagram.com/espacomelgoede.brecho/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-black/80 font-medium text-sm"
              >
                <Instagram className="w-5 h-5 text-[#F4A261]" />
                <span>@espacomelgoede.brecho</span>
              </a>
              
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-black text-white text-xs font-semibold uppercase tracking-wider px-4 py-2"
              >
                <MessageCircle className="w-4 h-4 fill-current text-[#8ECAE6]" />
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
