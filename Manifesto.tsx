import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface WordProps {
  children: React.ReactNode;
  range: number[];
  progress: MotionValue<number>;
  isHighlight?: boolean;
}

// Componente para renderizar cada palavra com animação individual
const Word: React.FC<WordProps> = ({ children, range, progress, isHighlight }) => {
  const opacity = useTransform(progress, range, [0.1, 1]);
  const blur = useTransform(progress, range, [10, 0]);
  const y = useTransform(progress, range, [20, 0]);
  
  // Se for destaque, transiciona para verde, senão para branco
  const color = useTransform(progress, range, ["#333333", isHighlight ? "#53E455" : "#F5F5F5"]);

  return (
    <motion.span 
      style={{ opacity, filter: useTransform(blur, b => `blur(${b}px)`), y, color }} 
      className={`inline-block mr-[0.25em] relative ${isHighlight ? 'font-bold' : 'font-light'}`}
    >
      {children}
    </motion.span>
  );
};

const Manifesto: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Ajustado para ["start 0.8", "start 0.25"]
    // Isso significa: começa quando o topo da seção está a 80% da tela,
    // e termina (fica totalmente nítido) quando o topo da seção chega a 25% da tela.
    // O texto será revelado muito mais rápido enquanto o usuário rola.
    offset: ["start 0.8", "start 0.25"]
  });

  const text = "O mercado está cheio de produções tecnicamente corretas, mas estrategicamente vazias. Vídeos que não comunicam posicionamento, não geram impacto, e não sustentam uma narrativa.";
  const words = text.split(" ");
  
  // Highlights config
  const highlights = ["estrategicamente", "vazias.", "impacto,", "não", "sustentam", "narrativa."];

  return (
    <section 
      id="problem_manifesto" 
      ref={containerRef} 
      className="relative py-40 px-6 md:px-24 bg-[#111] min-h-[100vh] flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Noise Texture Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0 mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      {/* Camera UI Overlay */}
      <div className="absolute top-10 right-10 flex items-center gap-2 z-10 opacity-60">
        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.6)]"></div>
        <span className="font-mono text-xs text-red-500 tracking-widest">REC [00:14:23]</span>
      </div>

      <div className="absolute top-10 left-10 z-10 opacity-40 hidden md:block">
        <span className="font-mono text-xs text-white tracking-widest border border-white/30 px-2 py-1">ISO 800</span>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-12 text-center md:text-left"
        >
          <span className="inline-flex items-center gap-2 border border-[#53E455]/30 bg-[#53E455]/5 text-[#53E455] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#53E455]"></span>
            O Cenário Atual
          </span>
        </motion.div>
        
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-secondary leading-[1.3] md:leading-[1.1] text-center md:text-left flex flex-wrap justify-center md:justify-start">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + (1 / words.length);
            return (
              <Word 
                key={i} 
                range={[start, end]} 
                progress={scrollYProgress}
                isHighlight={highlights.some(h => word.toLowerCase().includes(h.replace(/[.,]/g, '')))}
              >
                {word}
              </Word>
            );
          })}
        </h2>

        <motion.div 
            style={{ opacity: useTransform(scrollYProgress, [0.8, 1], [0, 1]), y: useTransform(scrollYProgress, [0.8, 1], [20, 0]) }}
            className="mt-20 border-l-2 border-[#53E455] pl-8 max-w-2xl ml-auto mr-0 md:mr-12"
        >
            <p className="text-xl md:text-2xl text-white font-secondary">
                A Rise Films existe para preencher essa lacuna.
            </p>
            <p className="text-gray-400 mt-2 font-light">
                Transformamos ruído em sinal. Movimento em propósito.
            </p>
        </motion.div>
      </div>
      
      {/* Decorative corners simulating viewfinder */}
      <div className="absolute top-8 left-8 w-8 h-8 border-t-2 border-l-2 border-white/20"></div>
      <div className="absolute top-8 right-8 w-8 h-8 border-t-2 border-r-2 border-white/20"></div>
      <div className="absolute bottom-8 left-8 w-8 h-8 border-b-2 border-l-2 border-white/20"></div>
      <div className="absolute bottom-8 right-8 w-8 h-8 border-b-2 border-r-2 border-white/20"></div>
    </section>
  );
};

export default Manifesto;