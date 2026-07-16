import React from 'react';
import { MapPin, Clock, Phone, Send, Instagram, Truck, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  const instagramUrl = 'https://www.instagram.com/espacomelgoede.brecho/';
  const whatsappUrl = 'https://wa.me/5542999016077?text=Olá!%20Gostaria%20de%20tirar%20uma%20dúvida%20sobre%20as%20peças.';

  return (
    <section id="contato" className="py-28 bg-[#FAF8F5] relative overflow-hidden border-t border-black/5">
      
      {/* Decorative vertical lines */}
      <div className="absolute top-0 left-[8%] w-[1px] h-full bg-black/[0.02] hidden lg:block -z-0" />
      <div className="absolute top-0 right-[35%] w-[1px] h-full bg-black/[0.02] hidden lg:block -z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Instagram Banner Section */}
        <motion.div 
          className="mb-28 bg-black text-white p-10 md:p-20 flex flex-col md:flex-row justify-between items-center gap-12 relative overflow-hidden shadow-2xl"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          {/* Subtle color blobs */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#F4A261]/20 to-transparent rounded-full -z-0" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-[#8ECAE6]/15 to-transparent rounded-full -z-0" />

          <div className="relative z-10 max-w-xl text-left">
            <span className="font-montserrat font-bold text-[9px] uppercase tracking-[0.25em] text-[#F4A261]">
              Acompanhe as Novidades Diárias
            </span>
            <h3 className="font-serif font-bold text-4xl md:text-6xl uppercase tracking-tight mt-3 mb-6 leading-tight">
              Nosso Instagram
            </h3>
            <p className="font-sans font-light text-xs md:text-sm text-white/70 leading-relaxed">
              Postamos garimpos fresquinhos nos stories e publicações todos os dias! Siga o perfil <strong className="font-semibold text-white">@espacomelgoede.brecho</strong> e garanta peças exclusivas assim que forem postadas.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#F4A261] text-white hover:bg-white hover:text-black font-semibold text-[10px] uppercase tracking-widest px-8 py-5 transition-all duration-300 shadow-lg"
            >
              <Instagram className="w-4 h-4" />
              <span>@espacomelgoede.brecho</span>
            </a>
          </div>
        </motion.div>

        {/* Contact Info & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Info Details (5 columns) */}
          <motion.div 
            className="lg:col-span-5 flex flex-col justify-between text-left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-serif italic text-4xl md:text-5xl text-gray-300">05</span>
                <div className="flex flex-col">
                  <span className="font-montserrat font-bold text-[9px] tracking-[0.25em] text-[#8ECAE6] uppercase">
                    Visita & Envios
                  </span>
                  <span className="font-serif font-bold text-lg text-black uppercase tracking-wider mt-1">
                    Fale Conosco
                  </span>
                </div>
              </div>
              
              <h2 className="font-serif font-bold text-4xl md:text-6xl text-black mb-8 leading-tight">
                Contatos & <br />Localização
              </h2>
              
              <p className="font-sans font-light text-sm text-black/60 leading-relaxed mb-10">
                Se você está na região de Guarapuava, faça uma visita para experimentar seus achados favoritos! Para outras regiões, enviamos por Correios ou transportadora para todo o Brasil.
              </p>

              {/* Contact Info Details Styled like a tags/invoices */}
              <div className="space-y-8">
                
                <div className="flex gap-4 items-start border-l border-black/10 pl-5">
                  <div>
                    <h4 className="font-montserrat font-bold text-[9px] uppercase tracking-wider text-[#F4A261]">
                      Endereço
                    </h4>
                    <p className="font-sans text-xs md:text-sm text-black/70 mt-1 leading-relaxed">
                      Rua Getúlio Vargas, 2340 - Centro<br />Guarapuava - PR, 85010-280
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start border-l border-black/10 pl-5">
                  <div>
                    <h4 className="font-montserrat font-bold text-[9px] uppercase tracking-wider text-[#8ECAE6]">
                      Horário de Funcionamento
                    </h4>
                    <div className="font-sans text-xs text-black/70 mt-1.5 space-y-1.5 leading-relaxed">
                      <p><span className="font-medium text-black">Segunda a Sexta:</span> 09:00 às 12:00, 13:00 às 18:00</p>
                      <p><span className="font-medium text-black">Sábado:</span> 09:00 às 15:00 (Sem fechar para o almoço)</p>
                      <p><span className="font-medium text-black">Domingo:</span> Fechado</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 items-start border-l border-black/10 pl-5">
                  <div>
                    <h4 className="font-montserrat font-bold text-[9px] uppercase tracking-wider text-black">
                      WhatsApp Comercial
                    </h4>
                    <p className="font-sans text-xs md:text-sm text-black/70 mt-1 font-semibold">
                      (42) 99901-6077
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Badges footer info */}
            <div className="flex flex-wrap gap-4 mt-12 pt-8 border-t border-black/5">
              <div className="flex items-center gap-2 bg-[#f4f3f0] px-4 py-2.5 border border-black/[0.04] text-black/80">
                <Truck className="w-3.5 h-3.5 text-[#F4A261]" />
                <span className="font-montserrat text-[8px] uppercase tracking-wider font-bold">Envio Nacional</span>
              </div>
              <div className="flex items-center gap-2 bg-[#f4f3f0] px-4 py-2.5 border border-black/[0.04] text-black/80">
                <Heart className="w-3.5 h-3.5 text-[#8ECAE6]" />
                <span className="font-montserrat text-[8px] uppercase tracking-wider font-bold">Moda Sustentável</span>
              </div>
            </div>
          </motion.div>

          {/* Map & Quick Chat (7 columns) */}
          <motion.div 
            className="lg:col-span-7 flex flex-col gap-8 text-left"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            {/* Interactive Map with Double Offset Frame */}
            <div className="relative">
              <div className="absolute top-4 -left-4 w-full h-full border border-black/5 -z-10" />
              <div className="absolute -bottom-4 right-4 w-full h-full border border-[#8ECAE6]/20 -z-10" />
              
              <div className="bg-white p-2 border border-black/[0.06] shadow-xl w-full h-[350px] md:h-[400px] relative overflow-hidden group">
                <iframe
                  title="Mapa de Localização"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.6755490714777!2d-51.46820542385311!3d-25.398914677583648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ef364d96c9c6bb%3A0xb33887550e5095d2!2sR.%20Get%C3%BAlio%20Vargas%2C%202340%20-%20Centro%2C%20Guarapuava%20-%20PR%2C%2085010-280!5e0!3m2!1spt-BR!2sbr!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                />
              </div>
            </div>

            {/* Quick action card */}
            <div className="bg-white border border-black/[0.04] p-8 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#8ECAE6]" />
              <div>
                <h4 className="font-serif font-bold text-lg text-black">
                  Alguma dúvida sobre as peças?
                </h4>
                <p className="font-sans font-light text-xs text-black/60 mt-1">
                  Abra uma conversa direta no nosso canal oficial de vendas no WhatsApp.
                </p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white hover:bg-[#F4A261] hover:text-black px-6 py-4 font-semibold text-[10px] uppercase tracking-widest flex items-center gap-2 whitespace-nowrap transition-colors duration-300 shadow-md w-full sm:w-auto justify-center"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Conversar</span>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
