import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12 py-6 flex justify-between items-center ${
          isScrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 bg-[#53E455] rounded-sm flex items-center justify-center">
             <span className="font-bold text-black text-xl">R</span>
           </div>
           <span className="font-secondary font-bold text-xl tracking-wider text-white">RISE FILMS</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm uppercase tracking-widest text-gray-300 hover:text-[#53E455] transition-colors">Serviços</a>
          <a href="#work" className="text-sm uppercase tracking-widest text-gray-300 hover:text-[#53E455] transition-colors">Portfólio</a>
          <a href="#methodology" className="text-sm uppercase tracking-widest text-gray-300 hover:text-[#53E455] transition-colors">Processo</a>
          <a 
            href="#contact" 
            className="px-6 py-2 border border-white/20 rounded-full text-sm uppercase tracking-widest hover:bg-[#53E455] hover:text-black hover:border-[#53E455] transition-all duration-300"
          >
            Iniciar Projeto
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={{ opacity: 0, x: '100%' }}
        animate={{ opacity: isMobileMenuOpen ? 1 : 0, x: isMobileMenuOpen ? '0%' : '100%' }}
        transition={{ type: "spring", damping: 20 }}
        className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-8 md:hidden"
      >
        <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-secondary text-white hover:text-[#53E455]">Serviços</a>
        <a href="#work" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-secondary text-white hover:text-[#53E455]">Portfólio</a>
        <a href="#methodology" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-secondary text-white hover:text-[#53E455]">Processo</a>
        <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-[#53E455] text-xl font-bold uppercase tracking-widest border-b border-[#53E455] pb-1">Iniciar Projeto</a>
      </motion.div>
    </>
  );
};

export default Navbar;