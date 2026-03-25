import { motion } from 'framer-motion';
import { Smartphone, Bell, CheckCircle, Clock } from 'lucide-react';

const features = [
  { icon: <Bell size={20} />, text: "Notificações em tempo real sobre cada etapa do seu evento" },
  { icon: <CheckCircle size={20} />, text: "Checklist interativo com todos os fornecedores e tarefas" },
  { icon: <Clock size={20} />, text: "Cronograma do dia atualizado ao vivo" },
  { icon: <Smartphone size={20} />, text: "Acesso pelo celular, a qualquer hora" },
];

const AppVip = () => {
  return (
    <section id="app-vip" className="py-24 bg-wedding-charcoal text-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <span className="text-wedding-gold text-sm tracking-[0.2em] uppercase font-medium mb-4 block">Tecnologia a seu favor</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
              Plataforma <span className="italic text-wedding-gold">Assessoria VIP</span>
            </h2>
            <p className="text-white/70 text-lg font-light leading-relaxed mb-8">
              Acompanhe cada detalhe do seu evento em tempo real pelo nosso aplicativo exclusivo. Você e seu casal têm acesso completo ao planejamento, fornecedores e cronograma — tudo na palma da mão.
            </p>
            <ul className="space-y-4">
              {features.map((f, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 text-white/80"
                >
                  <span className="text-wedding-gold flex-shrink-0">{f.icon}</span>
                  <span className="font-light">{f.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 flex justify-center"
          >
            <div className="relative w-64 h-[480px] bg-white/5 border border-wedding-gold/30 rounded-3xl flex flex-col items-center justify-center p-6 shadow-2xl">
              <div className="absolute top-4 w-20 h-1.5 bg-white/20 rounded-full"></div>
              <Smartphone size={48} className="text-wedding-gold mb-6" />
              <p className="text-center text-white/60 text-sm font-light leading-relaxed">
                Seu evento organizado e acompanhado em tempo real, direto no seu celular.
              </p>
              <div className="mt-8 w-full space-y-3">
                {["Cerimônia ✓", "Decoração ✓", "Buffet ✓", "Fotografia ✓"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/10 rounded-lg px-4 py-2">
                    <span className="w-2 h-2 rounded-full bg-wedding-gold flex-shrink-0"></span>
                    <span className="text-white/70 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <div className="absolute bottom-4 w-12 h-1.5 bg-white/20 rounded-full"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AppVip;
