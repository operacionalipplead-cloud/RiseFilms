import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    step: "01",
    title: "Imersão & Estratégia",
    text: "Não ligamos a câmera antes de entender o porquê. Definimos objetivos, KPIs e o papel da narrativa no seu negócio."
  },
  {
    step: "02",
    title: "Direção Criativa",
    text: "Tradução de conceitos abstratos em linguagem cinematográfica. Roteiro, storyboard e moodboards."
  },
  {
    step: "03",
    title: "Produção Executiva",
    text: "Rigor técnico, cronogramas precisos e gestão de equipe. Do set minimalista às grandes diárias."
  },
  {
    step: "04",
    title: "Pós-Produção & Entrega",
    text: "Montagem, color grading e sound design que refinam a intenção original. Formatos otimizados para cada canal."
  }
];

const Process: React.FC = () => {
  return (
    <section id="methodology" className="bg-[#0F0F0F] py-24 px-6 md:px-12">
      <div className="container mx-auto">
        <h3 className="text-4xl md:text-5xl font-secondary mb-16 text-white">Como Trabalhamos</h3>
        
        <div className="flex flex-col lg:flex-row gap-12 relative">
          {/* Left Column - Sticky Description (Conceptually sticky relative to items) 
              For simplicity in this layout, we'll iterate items and make them distinct cards 
              since true sticky scroll often requires fixed height containers.
          */}
          
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
            {steps.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ margin: "-100px" }}
                className="bg-[#181818] p-8 md:p-12 border border-white/5 hover:border-[#53E455]/50 transition-colors duration-500 group"
              >
                <div className="text-6xl font-secondary font-bold text-[#1E1E1E] group-hover:text-[#53E455] transition-colors mb-6">
                  {item.step}
                </div>
                <h4 className="text-2xl font-bold text-white mb-4">{item.title}</h4>
                <p className="text-gray-400 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;