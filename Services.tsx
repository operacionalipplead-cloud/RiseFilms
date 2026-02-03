import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowRight } from 'lucide-react';

// --- Animated SVG Components ---

const AnimIconStrategy = () => (
  <svg viewBox="0 0 200 200" className="w-64 h-64 opacity-90">
    <motion.circle 
      cx="100" cy="100" r="40" 
      stroke="#53E455" strokeWidth="2" fill="transparent"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    />
    <motion.circle 
      cx="100" cy="100" r="70" 
      stroke="#53E455" strokeWidth="1" fill="transparent"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 0.5 }}
      transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
    />
    <motion.circle 
      cx="100" cy="100" r="5" 
      fill="#53E455"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.5, type: "spring" }}
    />
    {/* Orbiting element */}
    <motion.circle 
       cx="100" cy="30" r="3" fill="#fff"
       animate={{ rotate: 360 }}
       style={{ originX: "100px", originY: "170px" }} // Relative to SVG coordinates implies center pivot
       transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
    />
  </svg>
);

const AnimIconStructure = () => (
  <svg viewBox="0 0 200 200" className="w-64 h-64 opacity-90">
    <motion.rect 
      x="60" y="60" width="80" height="80" 
      stroke="#53E455" strokeWidth="2" fill="transparent"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.5 }}
    />
    <motion.line 
      x1="100" y1="60" x2="100" y2="140" 
      stroke="#53E455" strokeWidth="1" 
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 0.5, duration: 1 }}
    />
    <motion.line 
      x1="60" y1="100" x2="140" y2="100" 
      stroke="#53E455" strokeWidth="1" 
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 0.5, duration: 1 }}
    />
    {[60, 100, 140].map((pos, i) => (
      <motion.circle 
        key={i} cx={pos} cy={pos} r="3" fill="#fff"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 + (i * 0.2) }}
      />
    ))}
  </svg>
);

const AnimIconFlow = () => (
  <svg viewBox="0 0 200 200" className="w-64 h-64 opacity-90">
    <motion.path
      d="M20,100 Q60,40 100,100 T180,100"
      stroke="#53E455" strokeWidth="2" fill="transparent"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.5 }}
    />
    <motion.path
      d="M20,120 Q60,60 100,120 T180,120"
      stroke="#53E455" strokeWidth="1" fill="transparent" opacity="0.5"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.5, delay: 0.2 }}
    />
    <motion.path
      d="M20,80 Q60,20 100,80 T180,80"
      stroke="#53E455" strokeWidth="1" fill="transparent" opacity="0.5"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.5, delay: 0.4 }}
    />
  </svg>
);

const AnimIconPulse = () => (
  <svg viewBox="0 0 200 200" className="w-64 h-64 opacity-90">
     {[1, 2, 3].map((i) => (
        <motion.rect
            key={i}
            x={40 + (i * 40)}
            y={100}
            width="20"
            height="40"
            fill="#53E455"
            initial={{ height: 10, y: 95 }}
            animate={{ 
                height: [20, 80, 20],
                y: [90, 60, 90]
            }}
            transition={{ 
                duration: 1, 
                repeat: Infinity, 
                delay: i * 0.2 
            }}
            opacity={0.7}
        />
     ))}
  </svg>
);

// --- Data ---

const services = [
  {
    id: "01",
    title: "Brand Films & Publicidade",
    desc: "Narrativas de alto impacto para posicionamento. Filmes que traduzem a essência da marca em segundos.",
    icon: <AnimIconStrategy />
  },
  {
    id: "02",
    title: "Conteúdo Institucional",
    desc: "Cultura e valores traduzidos em imagem. Transformamos o corporativo em algo humano e desejável.",
    icon: <AnimIconStructure />
  },
  {
    id: "03",
    title: "Séries Documentais",
    desc: "Profundidade e verdade. Histórias reais contadas com linguagem cinematográfica para gerar autoridade.",
    icon: <AnimIconFlow />
  },
  {
    id: "04",
    title: "Videocast & Social",
    desc: "Consistência estratégica. Formatos ágeis mas com rigor estético para manter a marca presente.",
    icon: <AnimIconPulse />
  }
];

const Services: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="services" className="py-32 px-6 md:px-24 bg-[#0F0F0F] relative">
      <div className="container mx-auto">
        <div className="mb-16">
            <h3 className="text-4xl md:text-5xl font-secondary text-white">
              Clareza e <br/>
              <span className="text-[#53E455] italic">Diferenciação</span>
            </h3>
            <div className="h-12 border-l border-white/20 ml-1 mt-6 pl-6 flex items-center">
                 <p className="text-gray-400 max-w-md text-sm">
                    Soluções completas para marcas que não aceitam o "mais do mesmo".
                 </p>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Left Column: Accordion List */}
            <div className="flex flex-col">
                {services.map((service, index) => {
                    const isActive = activeIndex === index;
                    return (
                        <div 
                            key={index} 
                            onClick={() => setActiveIndex(index)}
                            className={`border-b border-white/10 py-8 cursor-pointer group transition-all duration-300`}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-6">
                                    <span className={`text-sm font-mono tracking-widest ${isActive ? 'text-[#53E455]' : 'text-gray-600'}`}>
                                        {service.id}
                                    </span>
                                    <h4 className={`text-2xl md:text-3xl font-secondary transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'}`}>
                                        {service.title}
                                    </h4>
                                </div>
                                <div className={`transition-transform duration-300 ${isActive ? 'rotate-180 text-[#53E455]' : 'text-gray-600'}`}>
                                    {isActive ? <Minus size={20} /> : <Plus size={20} />}
                                </div>
                            </div>

                            <AnimatePresence>
                                {isActive && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                        className="overflow-hidden"
                                    >
                                        <div className="pl-12 pr-4 pb-2">
                                            <p className="text-gray-400 leading-relaxed mb-6">
                                                {service.desc}
                                            </p>
                                            <div className="flex items-center gap-3 text-[#53E455] text-sm font-bold tracking-widest uppercase hover:gap-5 transition-all duration-300">
                                                <span className="w-8 h-[1px] bg-[#53E455]"></span>
                                                Ver Projetos
                                                {/* <ArrowRight size={16} /> */}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </div>

            {/* Right Column: Visual Card */}
            <div className="hidden lg:block relative h-full min-h-[500px]">
                <div className="sticky top-32 w-full aspect-square rounded-xl border border-white/10 bg-[#0A0A0A] overflow-hidden relative">
                    
                    {/* Grid Background Effect */}
                    <div 
                        className="absolute inset-0 opacity-20"
                        style={{
                            backgroundImage: `linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)`,
                            backgroundSize: '40px 40px'
                        }}
                    ></div>

                    {/* Module Label */}
                    <div className="absolute top-6 right-6 font-mono text-xs text-gray-600 tracking-widest">
                        MÓDULO {services[activeIndex].id}
                    </div>
                    
                    {/* UI Dots */}
                    <div className="absolute top-6 left-6 flex gap-2">
                         <div className="w-3 h-3 rounded-full border border-[#53E455]"></div>
                         <div className="w-3 h-3 rounded-full bg-gray-800"></div>
                    </div>

                    {/* Animated Content */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                                transition={{ duration: 0.5 }}
                            >
                                {/* Glow Effect */}
                                <div className="absolute inset-0 bg-[#53E455] blur-[80px] opacity-10 rounded-full"></div>
                                
                                {services[activeIndex].icon}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Services;