import { create } from 'zustand';

interface AppState {
  isVideoModalOpen: boolean;
  activeVideoUrl: string | null;
  openVideoModal: (url: string) => void;
  closeVideoModal: () => void;
  cursorVariant: 'default' | 'hover';
  setCursorVariant: (variant: 'default' | 'hover') => void;
}

export const useStore = create<AppState>((set) => ({
  isVideoModalOpen: false,
  activeVideoUrl: null,
  openVideoModal: (url) => set({ isVideoModalOpen: true, activeVideoUrl: url }),
  closeVideoModal: () => set({ isVideoModalOpen: false, activeVideoUrl: null }),
  cursorVariant: 'default',
  setCursorVariant: (variant) => set({ cursorVariant: variant }),
}));
