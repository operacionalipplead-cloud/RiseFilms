import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, ArrowRight, MessageSquare, Briefcase, Users } from 'lucide-react';
import { FAQItem } from '../types';

const faqItems: FAQItem[] = [
  {
    q: "Vocês fazem projetos menores?",
    a: "Analisamos o impacto estratégico, não apenas o tamanho do budget. Se o projeto é vital para um momento específico da marca ou resolve uma dor real de comunicação, queremos conversar."
  },
  {
    q: "Atendem marcas e agências?",
    a: "Sim. Atuamos em duas frentes: como braço estratégico e criativo direto para marcas (End-to-End) e como parceiros de execução técnica de alto nível para agências (Production Service)."
  },
  {
    q: "Trabalham com outras produtoras?",
    a: "Acreditamos na colaboração. Operamos frequentemente em modelos de co-produção para grandes projetos, somando expertises específicas ou assumindo frentes de pós-produção."
  }
];

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-[#050505] py-24 px-6 md:px-24">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
          
          {/* Left: Positioning & Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#53E455] font-bold tracking-widest uppercase text-sm mb-4 block">Parceria de Negócio</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-secondary text-white mb-6 leading-tight">
              Sua marca exige mais do que apenas um fornecedor.
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Não estamos aqui apenas para ligar câmeras. Atuamos como parceiros para entender seu momento de negócio e desenhar a solução audiovisual que trará retorno real.
            </p>
            <p className="text-white text-xl font-secondary mb-12">
              Vamos conversar sobre o seu desafio?
            </p>
            
            <div className="space-y-6 mb-12">
              <a href="https://wa.me/5511995567878" className="inline-flex items-center gap-3 text-white hover:text-[#53E455] transition-colors group">
                <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:border-[#53E455] transition-colors">
                    <MessageSquare size={20} />
                </div>
                <span className="uppercase tracking-widest text-sm font-bold">Conversar no WhatsApp</span>
              </a>
              
              <div className="flex items-center gap-3 text-white hover:text-[#53E455] transition-colors group cursor-pointer">
                 <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:border-[#53E455] transition-colors">
                    <Instagram size={20} />
                </div>
                 <a href="https://instagram.com" className="uppercase tracking-widest text-sm font-bold">Acompanhe no Instagram</a>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="bg-[#0F0F0F] p-8 md:p-12 rounded-sm border border-white/5 relative"
          >
             {/* Decorative element */}
             <div className="absolute top-0 right-0 w-20 h-20 bg-[#53E455]/10 blur-xl rounded-full pointer-events-none" />

            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500">Nome</label>
                    <input type="text" className="w-full bg-transparent border-b border-gray-700 focus:border-[#53E455] text-white py-2 outline-none transition-all placeholder:text-gray-800" />
                </div>
                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500">Empresa</label>
                    <input type="text" className="w-full bg-transparent border-b border-gray-700 focus:border-[#53E455] text-white py-2 outline-none transition-all placeholder:text-gray-800" />
                </div>
              </div>
              
              <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500">Email Corporativo</label>
                  <input type="email" className="w-full bg-transparent border-b border-gray-700 focus:border-[#53E455] text-white py-2 outline-none transition-all placeholder:text-gray-800" />
              </div>

              <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500">Qual o seu desafio atual?</label>
                  <textarea rows={3} className="w-full bg-transparent border-b border-gray-700 focus:border-[#53E455] text-white py-2 outline-none transition-all placeholder:text-gray-800 resize-none"></textarea>
              </div>
              
              <button type="submit" className="w-full bg-white text-black font-bold uppercase tracking-widest py-5 mt-4 hover:bg-[#53E455] transition-colors flex justify-center items-center gap-2 group">
                <span>Iniciar Conversa Estratégica</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-xs text-gray-600 text-center mt-4">Respondemos em até 24 horas úteis.</p>
            </form>
          </motion.div>
        </div>

        {/* FAQ Section - Handling Objections */}
        <div className="border-t border-white/10 pt-16">
            <h3 className="text-2xl font-secondary text-white mb-10">Dúvidas Frequentes</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                {faqItems.map((item, index) => (
                    <div key={index} className="space-y-4">
                        <h4 className="text-[#53E455] font-secondary text-lg flex items-center gap-2">
                            {index === 0 && <Briefcase size={16} />}
                            {index === 1 && <Users size={16} />}
                            {index === 2 && <MessageSquare size={16} />}
                            {item.q}
                        </h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            {item.a}
                        </p>
                    </div>
                ))}
            </div>
        </div>

        <div className="mt-24 border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600 text-xs uppercase tracking-widest">
           <p>&copy; {new Date().getFullYear()} Rise Films. All Rights Reserved.</p>
           <p>Parte do TBS Group</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;