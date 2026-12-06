import { AnimatePresence, motion } from 'framer-motion';
import { Clapperboard } from 'lucide-react';
import { CINEMA_EASE } from './RevealSection';

export interface ActiveSceneToast {
  id: string;
  sceneNumber: string;
  title: string;
  nonce: number;
}

interface SceneTransitionOverlayProps {
  isVeilVisible: boolean;
  sceneToast: ActiveSceneToast | null;
}

export function SceneTransitionOverlay({
  isVeilVisible,
  sceneToast,
}: SceneTransitionOverlayProps) {
  return (
    <>
      {/* Subtle Cinema Crossfade Veil during Menu Jumps */}
      <AnimatePresence>
        {isVeilVisible && (
          <motion.div
            key="cinema-veil"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.72 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: CINEMA_EASE }}
            className="pointer-events-none fixed inset-0 z-30 mx-auto max-w-[460px] bg-[#0C0908] backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      {/* Brief Cinema Scene Slate Pill at Top-Center */}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-40 mx-auto flex max-w-[460px] justify-center px-16">
        <AnimatePresence mode="wait">
          {sceneToast && (
            <motion.div
              key={sceneToast.nonce}
              initial={{ opacity: 0, y: -16, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.95 }}
              transition={{ duration: 0.34, ease: CINEMA_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5D07A]/45 bg-[#190E0B]/92 px-3.5 py-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.55)] backdrop-blur-md"
            >
              <Clapperboard className="h-3.5 w-3.5 text-[#F5D07A]" />
              <span className="font-[family-name:var(--font-typewriter)] text-[10px] font-bold tracking-[0.18em] text-[#F4EDD6] uppercase">
                {sceneToast.sceneNumber} · {sceneToast.title}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
