import { AnimatePresence, motion } from 'framer-motion';
import { Disc3, VolumeX } from 'lucide-react';
import { WEDDING_DATA } from '../data/wedding';
import { CINEMA_EASE } from './RevealSection';

interface MusicToggleProps {
  visible: boolean;
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicToggle({
  visible,
  isPlaying,
  onToggle,
}: MusicToggleProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="music-toggle"
          initial={{ opacity: 0, scale: 0.6, y: -12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.5, delay: 0.25, ease: CINEMA_EASE }}
          className="pointer-events-none fixed inset-x-0 top-4 z-40 mx-auto flex w-full max-w-[460px] justify-end px-4"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.92 }}
            onClick={onToggle}
            aria-label={
              isPlaying
                ? `Matikan musik: ${WEDDING_DATA.bgmTitle}`
                : `Putar musik: ${WEDDING_DATA.bgmTitle}`
            }
            title={`${isPlaying ? 'Jeda' : 'Putar'} — ${WEDDING_DATA.bgmTitle}`}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F5D07A]/50 bg-[#1A0F0C]/85 text-[#F5D07A] shadow-[0_6px_20px_rgba(0,0,0,0.45)] backdrop-blur-md"
          >
            {isPlaying ? (
              <Disc3 className="h-5 w-5 animate-reel-spin text-[#F5D07A]" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#F4EDD6]/70" />
            )}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
