
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

const Hero = () => {
  const whatsappUrl = `https://wa.me/5511958987650?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre seus serviços.")}`;

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax-like effect */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transform scale-105"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6 flex flex-col items-center"
        >
          <span className="w-[1px] h-16 bg-wedding-gold mb-6 block"></span>
          <p className="text-sm md:text-base uppercase tracking-[0.3em] font-light text-wedding-gold-light">
            Marisa Dias Assessoria em Eventos
          </p>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-serif font-medium mb-8 leading-tight tracking-tight"
        >
          Assessoria completa para transformar seu evento em uma{' '}
          <span className="italic font-light">experiência inesquecível</span>,{' '}
          com a organização que você merece.
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="text-base md:text-lg font-light text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed italic"
        >
          Especialista em celebrar todas as formas de amor. Criamos eventos autênticos e inclusivos para que cada casal conte sua história do seu jeito.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-[#25d366] text-white font-medium text-sm tracking-[0.15em] hover:bg-[#1ebe5d] transition-all duration-300 uppercase shadow-lg"
          >
            <FaWhatsapp size={20} />
            Falar pelo WhatsApp
          </a>
          <a 
            href="#contact"
            className="inline-block px-10 py-4 bg-transparent border border-white/30 text-white font-light text-sm tracking-[0.2em] hover:bg-white hover:text-wedding-charcoal transition-all duration-500 uppercase"
          >
            Iniciar Planejamento
          </a>
        </motion.div>
      </div>    
    </section>
  );
};

export default Hero;
