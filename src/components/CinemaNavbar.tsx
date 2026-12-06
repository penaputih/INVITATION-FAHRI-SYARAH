import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarClock,
  Film,
  Gift,
  Heart,
  MapPin,
} from 'lucide-react';
import { CINEMA_EASE } from './RevealSection';

export interface NavItemConfig {
  id: string;
  label: string;
  sceneNumber: string;
  sceneTitle: string;
  icon: typeof Film;
}

export const NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'home',
    label: 'Home',
    sceneNumber: 'SCENE 01',
    sceneTitle: 'THE MARQUEE',
    icon: Film,
  },
  {
    id: 'venue',
    label: 'Venue',
    sceneNumber: 'SCENE 02',
    sceneTitle: 'VENUE & MAPS',
    icon: MapPin,
  },
  {
    id: 'couple',
    label: 'Couple',
    sceneNumber: 'SCENE 03',
    sceneTitle: 'THE CAST',
    icon: Heart,
  },
  {
    id: 'event',
    label: 'Event',
    sceneNumber: 'SCENE 04',
    sceneTitle: 'SHOWTIMES',
    icon: CalendarClock,
  },
  {
    id: 'gift',
    label: 'Gift',
    sceneNumber: 'SCENE 05',
    sceneTitle: 'WEDDING GIFT',
    icon: Gift,
  },
];

interface CinemaNavbarProps {
  visible: boolean;
  activeId: string;
  isNavigating: boolean;
  onActiveChange: (id: string) => void;
  onNavigate: (item: NavItemConfig) => void;
}

export function CinemaNavbar({
  visible,
  activeId,
  isNavigating,
  onActiveChange,
  onNavigate,
}: CinemaNavbarProps) {
  // Keep active tab synced during manual scrolling (paused briefly during menu jump)
  useEffect(() => {
    if (!visible || isNavigating) return;

    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          onActiveChange(visibleEntry.target.id);
        }
      },
      {
        rootMargin: '-32% 0px -48% 0px',
        threshold: [0.1, 0.3, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visible, isNavigating, onActiveChange]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          key="cinema-navbar"
          aria-label="Navigasi Undangan"
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: CINEMA_EASE }}
          className="fixed inset-x-0 bottom-3 z-40 mx-auto w-[calc(100%-24px)] max-w-[430px] pb-[env(safe-area-inset-bottom)]"
        >
          <div className="relative overflow-hidden rounded-2xl border border-[#F5D07A]/35 bg-[#190E0B]/92 px-1.5 py-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.72)] backdrop-blur-md">
            {/* Subtle Film-Strip Top Sprocket Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none mb-1 flex justify-between px-3 opacity-35"
            >
              {Array.from({ length: 16 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-[2.5px] w-2 rounded-full bg-[#F5D07A]"
                />
              ))}
            </div>

            <ul className="grid grid-cols-5 gap-0.5">
              {NAV_ITEMS.map((item) => {
                const { id, label, icon: Icon } = item;
                const isActive = activeId === id;
                return (
                  <li key={id} className="relative">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => onNavigate(item)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative flex min-h-[46px] w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 transition-colors duration-200 ${
                        isActive
                          ? 'text-[#FDF6EC]'
                          : 'text-[#F4EDD6]/65 hover:text-[#FDF6EC]'
                      }`}
                    >
                      {/* Fluid Spring-Gliding Active Spotlight Pill */}
                      {isActive && (
                        <motion.span
                          layoutId="cinema-nav-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-xl border border-[#F5D07A]/40 bg-gradient-to-b from-[#9E241E] to-[#741612] shadow-[0_4px_14px_rgba(217,56,41,0.4)]"
                        />
                      )}

                      <motion.span
                        animate={{
                          y: isActive ? -1.5 : 0,
                          scale: isActive ? 1.1 : 1,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 480,
                          damping: 26,
                        }}
                        className="relative z-10"
                      >
                        <Icon
                          className={`h-4 w-4 ${
                            isActive ? 'text-[#F5D07A]' : 'text-current'
                          }`}
                        />
                      </motion.span>
                      <span className="relative z-10 font-[family-name:var(--font-typewriter)] text-[9px] font-bold tracking-tight">
                        {label}
                      </span>
                    </motion.button>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
