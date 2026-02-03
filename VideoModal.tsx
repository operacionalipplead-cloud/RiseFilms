import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useStore } from '../store';

const VideoModal: React.FC = () => {
  const { isVideoModalOpen, activeVideoUrl, closeVideoModal } = useStore();

  return (
    <AnimatePresence>
      {isVideoModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-10"
          onClick={closeVideoModal}
        >
          <button
            onClick={closeVideoModal}
            className="absolute top-6 right-6 text-white hover:text-[#53E455] transition-colors"
          >
            <X size={32} />
          </button>
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-6xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl border border-[#333]"
            onClick={(e) => e.stopPropagation()}
          >
             {/* Placeholder for actual video player */}
            <div className="w-full h-full flex items-center justify-center bg-[#111]">
               <p className="text-gray-500">Video Player: {activeVideoUrl || 'Showreel'}</p>
               {/* In production, embed YouTube/Vimeo/HTML5 video here */}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default VideoModal;