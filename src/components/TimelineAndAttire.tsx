import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/wedding';
import {
  CINEMA_EASE,
  RevealSection,
  StaggerGroup,
  StaggerItem,
} from './RevealSection';
import { SparkleCluster } from './Sparkles';

interface TimelineAndAttireProps {
  pulseKey?: number;
}

export function TimelineAndAttire({ pulseKey = 0 }: TimelineAndAttireProps) {
  const [selectedSwatch, setSelectedSwatch] = useState(0);
  const activeSwatch = WEDDING_DATA.attirePalette[selectedSwatch];

  return (
    <section
      id="event"
      aria-label="Our Timeline and Attire Palette"
      className="paper-grain relative overflow-hidden px-6 py-16 text-[#5B3320]"
    >
      {/* Decorative Sparkles matching PDF Page 5 */}
      <SparkleCluster
        variant="trio"
        className="pointer-events-none absolute top-[54%] left-4 h-12 w-12 opacity-80"
      />
      <SparkleCluster
        variant="trio"
        className="pointer-events-none absolute right-4 bottom-24 h-12 w-12 opacity-80"
      />

      <div className="relative z-10 mx-auto max-w-[370px]">
        {/* PART 1: OUR TIMELINE */}
        <RevealSection pulseKey={pulseKey} className="text-center">
          <p className="font-[family-name:var(--font-typewriter)] text-[10px] font-bold tracking-[0.26em] text-[#5B3320]/65 uppercase">
            Showtimes
          </p>
          <h2 className="mt-1 font-[family-name:var(--font-script)] text-[3.3rem] leading-none text-[#5B3320]">
            Our Timeline
          </h2>
        </RevealSection>

        <StaggerGroup
          pulseKey={pulseKey}
          staggerDelay={0.11}
          className="mt-8 space-y-3.5"
        >
          {WEDDING_DATA.timeline.map((item) => (
            <StaggerItem key={item.title} direction="left">
              <div className="grid grid-cols-[74px_1fr] items-stretch gap-3">
                {/* Showtime Box */}
                <div className="flex items-start justify-center border-[1.5px] border-[#5B3320] bg-[#FDF6EC] px-2 py-2.5 font-[family-name:var(--font-condensed)] text-[#5B3320]">
                  <span className="text-[1.75rem] font-semibold leading-none tracking-tight">
                    {item.timeHour}
                  </span>
                  <span className="ml-0.5 text-sm font-semibold leading-none">
                    {item.timeMinute}
                  </span>
                </div>

                {/* Activity Box */}
                <div className="flex flex-col justify-center border-[1.5px] border-[#5B3320] bg-[#FDF6EC]/85 px-3.5 py-2">
                  <p className="font-[family-name:var(--font-condensed)] text-[1.18rem] font-semibold leading-tight tracking-[0.04em] text-[#5B3320] uppercase">
                    {item.title}
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-typewriter)] text-[11px] text-[#5B3320]/75">
                    {item.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}

          {/* WIB Date Footer Box */}
          <StaggerItem>
            <div className="mt-4 border-[1.5px] border-[#5B3320] bg-[#EFE5D1]/60 px-3 py-2 text-center font-[family-name:var(--font-typewriter)] text-[11px] font-bold tracking-[0.04em] text-[#5B3320]">
              {WEDDING_DATA.dateTimelineNote}
            </div>
          </StaggerItem>
        </StaggerGroup>

        {/* PART 2: ATTIRE PALETTE */}
        <RevealSection delay={0.1} className="mt-16 text-center">
          <h2 className="font-[family-name:var(--font-script)] text-[3.2rem] leading-none text-[#5B3320]">
            Attire Palette
          </h2>
          <p className="mx-auto mt-3 max-w-[260px] font-[family-name:var(--font-typewriter)] text-xs leading-relaxed text-[#5B3320]/85">
            Kindly coordinate your outfit with the shades below.
          </p>

          {/* Interactive 3 Swatches */}
          <div
            role="radiogroup"
            aria-label="Pilihan warna dress code"
            className="mt-7 grid grid-cols-3 gap-4"
          >
            {WEDDING_DATA.attirePalette.map((swatch, index) => {
              const isSelected = selectedSwatch === index;
              return (
                <motion.button
                  key={swatch.name}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setSelectedSwatch(index)}
                  className="group flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B3320]"
                >
                  <motion.span
                    animate={{
                      scale: isSelected ? 1.07 : 1,
                    }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className={`h-[76px] w-[76px] rounded-full border-2 ${
                      isSelected
                        ? 'border-[#0C0908] ring-4 ring-[#5B3320]/25'
                        : 'border-[#0C0908]/85'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="mt-2.5 font-[family-name:var(--font-condensed)] text-sm font-semibold tracking-wide text-[#5B3320]">
                    {swatch.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Animated Swatch Style Note Crossfade */}
          <div className="mt-5 min-h-[78px] overflow-hidden rounded-xl border border-[#5B3320]/20 bg-[#EFE5D1]/70 px-4 py-3 text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSwatch.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: CINEMA_EASE }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-condensed)] text-xs font-bold tracking-[0.12em] text-[#5B3320] uppercase">
                    {activeSwatch.name}
                  </span>
                  <span className="font-[family-name:var(--font-typewriter)] text-[11px] text-[#5B3320]/70">
                    {activeSwatch.hex}
                  </span>
                </div>
                <p className="mt-1 font-[family-name:var(--font-typewriter)] text-[11px] leading-relaxed text-[#5B3320]/85">
                  {activeSwatch.note}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
