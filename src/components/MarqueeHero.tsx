import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Ticket } from 'lucide-react';
import { WEDDING_DATA } from '../data/wedding';
import { CINEMA_EASE } from './RevealSection';

const TOP_BULB_COUNT = 18;
const SIDE_BULB_COUNT = 5;

interface MarqueeHeroProps {
  guestName: string | null;
  isOpened: boolean;
  pulseKey?: number;
  onOpen: () => void;
  onScrollToVenue?: () => void;
}

export function MarqueeHero({
  guestName,
  isOpened,
  pulseKey = 0,
  onOpen,
  onScrollToVenue,
}: MarqueeHeroProps) {
  return (
    <section
      id="home"
      aria-label="Cinema Marquee Opening Cover"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#0C0908]"
    >
      {/* Vintage Night Theater Facade Photo */}
      <motion.img
        key={`bg-${pulseKey}`}
        src={WEDDING_DATA.marqueeBgImage}
        alt="Vintage cinema theater exterior at night"
        initial={{ scale: 1.07, opacity: 0.8 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.3, ease: CINEMA_EASE }}
        style={{
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
        className="absolute inset-0 h-full w-full object-cover object-bottom"
      />

      {/* Top night sky blend & bottom gradient for crisp contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C0908]/85 via-[#0C0908]/10 to-[#0C0908]/95" />

      {/* Top Cinema Header */}
      <motion.div
        key={`top-${pulseKey}`}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: CINEMA_EASE }}
        className="relative z-10 pt-8 text-center"
      >
        <p className="font-[family-name:var(--font-typewriter)] text-[10px] tracking-[0.3em] text-[#F5D07A]/75 uppercase">
          Now Presenting · Bandung
        </p>
      </motion.div>

      {/* Centerpiece: Neon WEDDING + Classic Illuminated Marquee Board */}
      <motion.div
        key={`marquee-${pulseKey}`}
        initial={{ opacity: 0, y: 22, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.16, ease: CINEMA_EASE }}
        className={`relative z-10 mx-auto my-auto w-full px-4 ${isOpened ? 'pb-16' : 'pb-4'
          }`}
      >
        {/* Glowing Neon Red WEDDING Letters */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.25, ease: CINEMA_EASE }}
          className="neon-wedding-text mb-1 text-center font-[family-name:var(--font-marquee)] text-[4.1rem] leading-[0.88] tracking-[0.12em] select-none sm:text-[4.5rem]"
          style={{
            WebkitTextStroke: '1.5px rgba(255, 224, 198, 0.55)',
          }}
        >
          WEDDING
        </motion.h1>

        {/* Marquee Frame with Chasing Warm Bulbs */}
        <div className="relative rounded-md border-[3px] border-[#8D6432] bg-[#3B2614] p-2.5 shadow-[0_18px_45px_rgba(0,0,0,0.85)]">
          {/* Top Bulb Row */}
          <div
            aria-hidden="true"
            className="mb-1.5 flex items-center justify-between px-0.5"
          >
            {Array.from({ length: TOP_BULB_COUNT }).map((_, i) => (
              <span
                key={`t-${i}`}
                className={`marquee-bulb ${i % 2 === 0 ? 'marquee-bulb-a' : 'marquee-bulb-b'}`}
              />
            ))}
          </div>

          {/* Middle Section: Left Bulbs + Slatted Signboard + Right Bulbs */}
          <div className="flex items-stretch gap-1.5">
            <div
              aria-hidden="true"
              className="flex flex-col justify-between py-1"
            >
              {Array.from({ length: SIDE_BULB_COUNT }).map((_, i) => (
                <span
                  key={`l-${i}`}
                  className={`marquee-bulb ${i % 2 === 0 ? 'marquee-bulb-b' : 'marquee-bulb-a'}`}
                />
              ))}
            </div>

            {/* Backlit Marquee Letterboard with Staggered Line Reveal */}
            <div className="marquee-slats flex-1 rounded-sm border border-[#7A5428]/50 px-3 py-3.5 text-center text-[#23170F]">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.34, ease: CINEMA_EASE }}
                className="font-[family-name:var(--font-condensed)] text-[1.65rem] font-bold leading-none tracking-[0.06em] uppercase"
              >
                COMING SOON
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.44, ease: CINEMA_EASE }}
                className="mt-1.5 font-[family-name:var(--font-condensed)] text-[1.08rem] font-semibold leading-tight tracking-[0.04em]"
              >
                {WEDDING_DATA.tagline}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.54, ease: CINEMA_EASE }}
                className="mt-1.5 font-[family-name:var(--font-condensed)] text-[1.15rem] font-bold leading-tight tracking-[0.06em] uppercase"
              >
                STARRING: FAHRI &amp; SYARAH
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.64, ease: CINEMA_EASE }}
                className="mt-1.5 font-[family-name:var(--font-condensed)] text-[1.05rem] font-bold leading-tight tracking-[0.08em] uppercase text-[#5B3320]"
              >
                {WEDDING_DATA.dateMarquee}
              </motion.p>
            </div>

            <div
              aria-hidden="true"
              className="flex flex-col justify-between py-1"
            >
              {Array.from({ length: SIDE_BULB_COUNT }).map((_, i) => (
                <span
                  key={`r-${i}`}
                  className={`marquee-bulb ${i % 2 === 0 ? 'marquee-bulb-a' : 'marquee-bulb-b'}`}
                />
              ))}
            </div>
          </div>

          {/* Bottom Bulb Row */}
          <div
            aria-hidden="true"
            className="mt-1.5 flex items-center justify-between px-0.5"
          >
            {Array.from({ length: TOP_BULB_COUNT }).map((_, i) => (
              <span
                key={`b-${i}`}
                className={`marquee-bulb ${i % 2 === 0 ? 'marquee-bulb-b' : 'marquee-bulb-a'}`}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Bottom Gate Area: Locked Open Invitation CTA -> Unlocked Scroll Cue */}
      <div className="relative z-10 px-6 pb-8 text-center">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="gate-controls"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, delay: 0.45, ease: CINEMA_EASE }}
              className="mx-auto max-w-[300px] space-y-3.5 pb-2"
            >
              {/* Guest Seat Reservation Box */}
              <div className="rounded-xl border border-[#F5D07A]/35 bg-[#190C0A]/80 px-4 py-2.5 backdrop-blur-md">
                <p className="font-[family-name:var(--font-typewriter)] text-[10px] tracking-[0.18em] text-[#F5D07A]/90 uppercase">
                  Front Row Seat Reserved For
                </p>
                <p className="mt-0.5 truncate font-[family-name:var(--font-sans)] text-base font-semibold text-[#FDF6EC]">
                  {guestName || 'Dear Special Guest'}
                </p>
              </div>

              {/* Mandatory Open Invitation Gate Button */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpen}
                className="btn-cinema-shimmer group relative inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#F5D07A]/70 bg-gradient-to-r from-[#8B1E1A] via-[#B42A21] to-[#8B1E1A] px-7 py-3.5 text-sm font-semibold tracking-[0.14em] text-[#FDF6EC] uppercase shadow-[0_8px_28px_rgba(217,56,41,0.45)] transition-colors duration-300 hover:border-[#F5D07A] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#F5D07A]"
              >
                <Ticket className="h-4 w-4 text-[#F5D07A] transition-transform duration-300 group-hover:-rotate-12" />
                <span>Open Invitation</span>
              </motion.button>

              <p className="font-[family-name:var(--font-typewriter)] text-[10px] tracking-[0.12em] text-[#FDF6EC]/60">
                Tap untuk membuka undangan
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="scroll-cue"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: CINEMA_EASE }}
              className="pb-16"
            >
              <button
                type="button"
                onClick={onScrollToVenue}
                className="inline-flex cursor-pointer flex-col items-center gap-1 text-[#F4EDD6]/80 transition-colors hover:text-[#F5D07A]"
              >
                <span className="font-[family-name:var(--font-typewriter)] text-[10px] tracking-[0.25em] uppercase">
                  Scroll to Enter
                </span>
                <ChevronDown className="h-4 w-4 animate-bounce text-[#F5D07A]" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
