import React from 'react';
import { motion } from 'framer-motion';
import { Film, BrainCircuit, Layers, Share2 } from 'lucide-react';

const differentials = [
  {
    icon: <Film className="w-8 h-8 text-[#53E455]" />,
    title: "DNA Cinematográfico",
    text: "Não fazemos apenas vídeos, fazemos cinema para marcas. Rigor estético, iluminação narrativa e direção de arte que elevam a percepção de valor."
  },
  {
    icon: <BrainCircuit className="w-8 h-8 text-[#53E455]" />,
    title: "Parceria Estratégica",
    text: "Pensamos junto. Não executamos briefings cegamente; entendemos o momento do negócio para criar ativos que geram conversa real."
  },
  {
    icon: <Layers className="w-8 h-8 text-[#53E455]" />,
    title: "Flexibilidade Operacional",
    text: "Formatos adaptáveis à necessidade. De squads ágeis para digital a grandes sets de publicidade ou modelos de co-produção."
  },
  {
    icon: <Share2 className="w-8 h-8 text-[#53E455]" />,
    title: "Ecossistema TBS Group",
    text: "Powerhouse criativa. Operamos integrados a experts de branding, design e performance, garantindo coerência em todas as pontas."
  }
];

const Ecosystem: React.FC = () => {
  return (
    <section id="ecosystem_authority" className="py-32 px-6 md:px-24 bg-[#0F0F0F] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#53E455]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="mb-20 md:text-center max-w-4xl mx-auto"
        >
          <span className="text-[#53E455] text-sm uppercase tracking-widest border border-[#53E455]/30 px-4 py-1 rounded-full bg-[#53E455]/5">
            Por que Rise Films?
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-secondary mt-6 mb-6 text-white leading-tight">
            Visão de negócio com <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#53E455] to-white">alma de cinema.</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Unimos a arte da narrativa visual com a inteligência de um ecossistema completo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {differentials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#181818] p-8 rounded-sm border border-white/5 hover:border-[#53E455]/40 transition-all duration-300 group"
            >
              <div className="mb-6 bg-black/50 w-16 h-16 rounded-full flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-secondary text-white mb-4">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-24 text-center"
        >
           <p className="text-gray-500 uppercase tracking-widest text-xs mb-4">A prova real</p>
           <div className="w-[1px] h-16 bg-gradient-to-b from-[#53E455] to-transparent mx-auto"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Ecosystem;