import React from 'react';
import { MapPin, Clock, Phone, Send, Instagram, Truck, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  const instagramUrl = 'https://www.instagram.com/espacomelgoede.brecho/';
  const whatsappUrl = 'https://wa.me/5542999016077?text=Olá!%20Gostaria%20de%20tirar%20uma%20dúvida%20sobre%20as%20peças.';

  return (
    <section id="contato" className="py-24 bg-[#ffffff]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Instagram Banner Section */}
        <motion.div 
          className="mb-24 bg-[#121212] text-white p-8 md:p-16 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          {/* Subtle details */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#F4A261]/20 to-transparent rounded-full -z-0" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-[#8ECAE6]/10 to-transparent rounded-full -z-0" />

          <div className="relative z-10 max-w-xl">
            <span className="font-sans font-bold text-xs uppercase tracking-widest text-[#F4A261]">
              Acompanhe as Novidades Diárias
            </span>
            <h3 className="font-montserrat font-bold text-3xl md:text-5xl uppercase tracking-tight mt-2 mb-4 leading-tight">
              Siga nosso Instagram
            </h3>
            <p className="font-sans font-light text-xs md:text-sm text-white/70 leading-relaxed">
              Postamos garimpos fresquinhos todos os dias nos stories e feed! Siga <strong className="font-semibold text-white">@espacomelgoede.brecho</strong> e não perca as peças exclusivas que chegam semanalmente.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#F4A261] text-white hover:bg-white hover:text-black font-semibold text-xs uppercase tracking-widest px-8 py-4 transition-all duration-300"
            >
              <Instagram className="w-4 h-4" />
              <span>@espacomelgoede.brecho</span>
            </a>
          </div>
        </motion.div>

        {/* Contact Info & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Info Details (5 columns) */}
          <motion.div 
            className="lg:col-span-5 flex flex-col justify-between"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-8 h-[1px] bg-[#8ECAE6]" />
                <span className="font-sans font-semibold text-xs tracking-widest text-[#8ECAE6] uppercase">Venha Conhecer</span>
              </div>
              
              <h2 className="font-montserrat font-bold text-3xl md:text-5xl uppercase tracking-tight text-black mb-8">
                Fale Conosco
              </h2>
              
              <p className="font-sans font-light text-sm text-black/60 leading-relaxed mb-10">
                Se você está na região de Guarapuava, faça uma visita para experimentar seus achados favoritos! Para outras regiões, enviamos por Correios ou transportadora para todo o Brasil.
              </p>

              {/* Contact list */}
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-[#f7f7f7] border border-gray-100 flex items-center justify-center text-black">
                    <MapPin className="w-5 h-5 text-[#F4A261]" />
                  </div>
                  <div>
                    <h4 className="font-montserrat font-bold text-xs uppercase tracking-wider text-black">Endereço</h4>
                    <p className="font-sans text-xs md:text-sm text-black/70 mt-1">
                      Rua Getúlio Vargas, 2340 - Centro<br />Guarapuava - PR, 85010-280
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-[#f7f7f7] border border-gray-100 flex items-center justify-center text-black">
                    <Clock className="w-5 h-5 text-[#8ECAE6]" />
                  </div>
                  <div>
                    <h4 className="font-montserrat font-bold text-xs uppercase tracking-wider text-black">Horário de Funcionamento</h4>
                    <div className="font-sans text-xs text-black/70 mt-1 space-y-1">
                      <p><span className="font-medium text-black">Segunda a Sexta:</span> 09:00 às 12:00, 13:00 às 18:00</p>
                      <p><span className="font-medium text-black">Sábado:</span> 09:00 às 15:00 (Direto)</p>
                      <p><span className="font-medium text-black">Domingo:</span> Fechado</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-[#f7f7f7] border border-gray-100 flex items-center justify-center text-black">
                    <Phone className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-montserrat font-bold text-xs uppercase tracking-wider text-black">Telefone / WhatsApp</h4>
                    <p className="font-sans text-xs md:text-sm text-black/70 mt-1">
                      (42) 99901-6077
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Badges footer info */}
            <div className="flex flex-wrap gap-4 mt-12 pt-8 border-t border-gray-100">
              <div className="flex items-center gap-2 bg-[#f7f7f7] px-4 py-2 border border-gray-100">
                <Truck className="w-4 h-4 text-[#F4A261]" />
                <span className="font-sans text-[10px] uppercase tracking-wider font-semibold text-black/80">Envio Nacional</span>
              </div>
              <div className="flex items-center gap-2 bg-[#f7f7f7] px-4 py-2 border border-gray-100">
                <Heart className="w-4 h-4 text-[#8ECAE6]" />
                <span className="font-sans text-[10px] uppercase tracking-wider font-semibold text-black/80">Moda Circular</span>
              </div>
            </div>
          </motion.div>

          {/* Map & CTA Form Container (7 columns) */}
          <motion.div 
            className="lg:col-span-7 flex flex-col gap-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            {/* Interactive Map */}
            <div className="bg-gray-100 w-full h-[350px] md:h-[400px] border border-gray-200 relative overflow-hidden group shadow-sm">
              <iframe
                title="Mapa do Brechó"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.6755490714777!2d-51.46820542385311!3d-25.398914677583648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ef364d96c9c6bb%3A0xb33887550e5095d2!2sR.%20Get%C3%BAlio%20Vargas%2C%202340%20-%20Centro%2C%20Guarapuava%20-%20PR%2C%2085010-280!5e0!3m2!1spt-BR!2sbr!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              />
            </div>

            {/* Quick action card */}
            <div className="bg-[#f7f7f7] border border-gray-100 p-6 md:p-8 flex justify-between items-center gap-6">
              <div>
                <h4 className="font-montserrat font-bold text-xs uppercase tracking-wider text-black">
                  Quer tirar dúvidas agora?
                </h4>
                <p className="font-sans text-[11px] text-black/60 mt-1">
                  Abra uma conversa direta no nosso canal oficial de vendas.
                </p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white hover:bg-[#F4A261] hover:text-black px-6 py-3 font-semibold text-[10px] uppercase tracking-widest flex items-center gap-2 whitespace-nowrap transition-colors duration-300 shadow-md"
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
