import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  { name: "Project Alpha", client: "Tech Giant", image: "https://picsum.photos/800/450?random=1" },
  { name: "Project Beta", client: "Fashion Label", image: "https://picsum.photos/800/450?random=2" },
  { name: "Project Gamma", client: "Finance Corp", image: "https://picsum.photos/800/450?random=3" },
  { name: "Project Delta", client: "Automotive", image: "https://picsum.photos/800/450?random=4" },
  { name: "Project Epsilon", client: "Sports Brand", image: "https://picsum.photos/800/450?random=5" },
];

const Portfolio: React.FC = () => {
  const scrollContainer = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainer.current) {
      // Ajuste dinâmico do scroll baseando-se na largura do primeiro filho para precisão
      const itemWidth = scrollContainer.current.children[1]?.clientWidth || 300; // index 0 é o style tag
      const scrollAmount = direction === 'left' ? -itemWidth : itemWidth;
      scrollContainer.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="work" className="py-24 bg-[#0A0A0A] border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header + Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 gap-8 md:gap-6">
           <div className="text-center md:text-left">
              <h3 className="text-3xl md:text-5xl font-secondary text-white mb-2">Repertório &<br/>Prova Real</h3>
              <p className="text-gray-500 uppercase tracking-widest text-sm">Nossa curadoria de projetos</p>
           </div>
           
           <div className="flex gap-4">
              <button 
                onClick={() => scroll('left')}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#53E455] hover:text-black hover:border-[#53E455] transition-all active:scale-95"
                aria-label="Projeto anterior"
              >
                <ArrowLeft size={20} />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#53E455] hover:text-black hover:border-[#53E455] transition-all active:scale-95"
                aria-label="Próximo projeto"
              >
                <ArrowRight size={20} />
              </button>
           </div>
        </div>

        {/* Carousel Container */}
        <div 
            ref={scrollContainer}
            className="flex gap-6 md:gap-8 overflow-x-auto pb-8 snap-x snap-mandatory"
            style={{ 
              scrollbarWidth: 'none',  /* Firefox */
              msOverflowStyle: 'none'  /* IE and Edge */
            }}
        >
            {/* Style tag para esconder scrollbar no Chrome/Safari/Webkit dentro do componente */}
            <style>
              {`
                .hide-scrollbar::-webkit-scrollbar {
                  display: none;
                }
              `}
            </style>
            
            {projects.map((project, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    // Mobile: min-w-full (1 item por vez). Desktop: min-w-[600px]
                    className="min-w-full md:min-w-[600px] snap-center flex-shrink-0"
                >
                    <div className="group cursor-pointer relative block">
                        {/* Container da Imagem */}
                        <div className="aspect-video overflow-hidden rounded-sm bg-[#1a1a1a] mb-4 md:mb-6 relative">
                             <img 
                                src={project.image} 
                                alt={project.name} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                             />
                             <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                        </div>
                        
                        {/* Container do Texto - Layout abaixo da imagem */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-4 group-hover:border-[#53E455]/50 transition-colors duration-300 gap-2">
                            <div>
                                <h4 className="text-xl md:text-2xl font-secondary text-white mb-1 group-hover:text-[#53E455] transition-colors">{project.name}</h4>
                                <span className="text-gray-500 text-xs uppercase tracking-wider block">{project.client}</span>
                            </div>
                            
                            <span className="text-sm text-gray-500 group-hover:text-white transition-colors uppercase tracking-widest text-[10px] md:text-xs">
                                Ver Case
                            </span>
                        </div>
                    </div>
                </motion.div>
            ))}
            
            {/* Espaçador final (apenas desktop para evitar bug de layout no snap full-width mobile) */}
            <div className="hidden md:block min-w-[5vw]"></div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;