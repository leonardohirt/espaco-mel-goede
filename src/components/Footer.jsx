import React from 'react';
import { Instagram, MessageCircle, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Destaques', href: '#destaques' },
    { name: 'Vitrine', href: '#vitrine' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Contato', href: '#contato' },
  ];

  const instagramUrl = 'https://www.instagram.com/espacomelgoede.brecho/';
  const whatsappUrl = 'https://wa.me/5542999016077?text=Olá!%20Vi%20o%20site%20e%20gostaria%20de%20tirar%20uma%20dúvida.';

  return (
    <footer className="bg-black text-white py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          {/* Logo & Tagline (5 columns) */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-white/10 bg-white flex items-center justify-center p-0.5 shadow-md">
                <img 
                  src="/logo.jpg" 
                  alt="Espaço Mel Goede Logo" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="text-left">
                <h4 className="font-montserrat font-bold text-xs tracking-[0.25em] uppercase text-white leading-none">
                  ESPAÇO MEL GOEDE
                </h4>
                <p className="font-serif italic text-[9px] text-white/50 tracking-wider mt-1">
                  Curadoria de Brechó
                </p>
              </div>
            </div>
            
            <p className="font-sans font-light text-xs text-white/60 max-w-sm leading-relaxed mb-6">
              Peças curadas com carinho para trazer sofisticação e sustentabilidade para o seu guarda-roupa. Moda com história, estilo e exclusividade.
            </p>
            
            {/* Social media icons */}
            <div className="flex gap-4">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors duration-300 bg-white/5 p-2.5 rounded-full hover:bg-[#F4A261]"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors duration-300 bg-white/5 p-2.5 rounded-full hover:bg-[#8ECAE6]"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </a>
            </div>
          </div>

          {/* Quick links (4 columns) */}
          <div className="md:col-span-4 flex flex-col items-center justify-center">
            <h5 className="font-montserrat font-semibold text-[10px] uppercase tracking-[0.2em] text-[#F4A261] mb-6">
              Navegação
            </h5>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3 justify-items-center text-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-montserrat font-medium text-[9px] tracking-[0.1em] uppercase text-white/60 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Copyright/Credentials (3 columns) */}
          <div className="md:col-span-3 flex flex-col items-center md:items-end text-center md:text-right border-t md:border-t-0 border-white/5 pt-8 md:pt-0">
            <h5 className="font-serif font-bold text-sm text-[#F4A261] mb-2">
              Envio Nacional
            </h5>
            <p className="font-montserrat text-[8px] text-white/40 mb-8 uppercase tracking-[0.25em]">
              Correios & Transportadora
            </p>
            
            <p className="font-sans text-[10px] text-white/40 leading-relaxed">
              &copy; {currentYear} Espaço Mel Goede Brechó.<br />
              Todos os direitos reservados.
            </p>
          </div>

        </div>

        {/* Bottom Dev credits */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-12 pt-8 border-t border-white/5 text-[9px] text-white/30 font-light gap-4">
          <p>CNPJ / Registro Comercial Local: Guarapuava - PR</p>
          <p className="flex items-center gap-1 font-montserrat tracking-widest text-[8px] uppercase">
            Feito com <Heart className="w-2.5 h-2.5 text-[#F4A261] fill-current" /> para um consumo consciente
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
