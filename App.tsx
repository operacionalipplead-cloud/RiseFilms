import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Services from './components/Services';
import Process from './components/Process';
import Ecosystem from './components/Ecosystem';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import VideoModal from './components/VideoModal';

const App: React.FC = () => {
  useEffect(() => {
    // Initialize Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      // Cleanup lenis instance if needed
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-[#0F0F0F] min-h-screen text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        <Services />
        <Process />
        <Ecosystem />
        <Portfolio />
        <Contact />
      </main>
      <VideoModal />
    </div>
  );
};

export default App;