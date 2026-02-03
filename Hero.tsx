import React, { useRef, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { useStore } from '../store';

// --- 3D Components ---
function StarField(props: any) {
  const ref = useRef<any>();
  
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  // Generate random points
  const sphere = new Float32Array(5000); 
  for(let i=0; i<5000; i++) {
     sphere[i] = (Math.random() - 0.5) * 10; // Simple random spread
  }

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#53E455"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.4}
        />
      </Points>
    </group>
  );
}

const Hero: React.FC = () => {
  const { openVideoModal } = useStore();

  return (
    <section id="hero_section" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0F0F0F] pt-20 md:pt-0">
      
      {/* Background Visuals */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         {/* Fallback gradient */}
         <div className="absolute inset-0 bg-gradient-to-tr from-[#050505] via-[#111] to-[#0a0a0a]" />
         <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#53E455] rounded-full mix-blend-screen blur-[120px] opacity-10 animate-pulse" />
         
         {/* 3D Canvas Layer */}
         <div className="absolute inset-0 opacity-40">
            <Suspense fallback={null}>
                <Canvas camera={{ position: [0, 0, 1] }}>
                    <StarField />
                </Canvas>
            </Suspense>
         </div>
      </div>

      {/* Content Grid */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12 md:gap-8">
        
        {/* Left Column: Text */}
        <div className="w-full md:w-1/2 text-center md:text-left space-y-8">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
          >
             <h1 className="text-5xl md:text-6xl lg:text-8xl font-secondary font-bold tracking-tight leading-[1.1] text-white">
               ESTRATÉGIA + <br />
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">CINEMA</span>
             </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto md:mx-0 font-light"
          >
            Não entregamos apenas vídeos. Atuamos como extensão estratégica do seu time para transformar interesse em conversa e marcas em legado.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-col md:flex-row items-center gap-6 justify-center md:justify-start pt-4"
          >
            <a 
              href="#contact" 
              className="bg-[#53E455] text-black font-bold uppercase tracking-widest px-8 py-4 rounded-sm hover:bg-white transition-colors duration-300 w-full md:w-auto text-center"
            >
              Iniciar Conversa
            </a>
            
            <button 
              onClick={() => openVideoModal('showreel')}
              className="group flex items-center gap-3 text-white hover:text-[#53E455] transition-colors"
            >
              <div className="w-12 h-12 border border-white/30 rounded-full flex items-center justify-center group-hover:border-[#53E455] transition-colors">
                <Play size={16} fill="currentColor" className="ml-1" />
              </div>
              <span className="uppercase tracking-widest text-sm font-semibold">Ver Showreel</span>
            </button>
          </motion.div>
        </div>

        {/* Right Column: Short Loop Video */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end relative">
           <motion.div
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 1, delay: 0.5 }}
             className="relative w-full max-w-md aspect-[4/5] md:aspect-[3/4]"
           >
              {/* Glow Effect behind video */}
              <div className="absolute -inset-1 bg-gradient-to-b from-[#53E455]/20 to-transparent blur-2xl rounded-lg opacity-50" />
              
              {/* Video Container */}
              <div className="relative w-full h-full rounded-lg overflow-hidden border border-white/10 shadow-2xl bg-[#0a0a0a]">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover opacity-80 mix-blend-lighten"
                  // Using a high-quality abstract cinematic placeholder loop
                  src="https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-seen-from-the-heights-in-a-sunset-26070-large.mp4"
                >
                  <source src="https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-seen-from-the-heights-in-a-sunset-26070-large.mp4" type="video/mp4" />
                </video>
                
                {/* Overlay Gradient/Grain */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent opacity-60" />
                
                {/* Floating Badge on Video */}
                <div className="absolute bottom-6 left-6 backdrop-blur-md bg-black/40 border border-white/10 px-4 py-2 rounded-full">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#53E455] rounded-full animate-pulse" />
                    <span className="text-xs uppercase tracking-widest text-white/90">Strategic Vision</span>
                  </div>
                </div>
              </div>
           </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;