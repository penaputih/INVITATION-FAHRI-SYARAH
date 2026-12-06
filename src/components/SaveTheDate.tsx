import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus, Download } from 'lucide-react';
import { WEDDING_DATA } from '../data/wedding';
import { downloadIcsFile, getGoogleCalendarUrl } from '../utils/calendar';
import { CINEMA_EASE, RevealSection } from './RevealSection';
import { SparkleCluster } from './Sparkles';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeCountdown(targetIso: string): CountdownState {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function SaveTheDate() {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    computeCountdown(WEDDING_DATA.dateISO),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(computeCountdown(WEDDING_DATA.dateISO));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="save-the-date"
      aria-label="Save The Date and Countdown"
      className="paper-grain relative overflow-hidden px-6 pt-14 pb-16 text-[#5B3320]"
    >
      {/* Decorative Sparkles matching PDF Page 3 */}
      <SparkleCluster
        variant="single"
        className="pointer-events-none absolute top-10 left-8 h-7 w-7 opacity-80"
      />
      <SparkleCluster
        variant="trio"
        className="pointer-events-none absolute top-32 left-4 h-12 w-12 opacity-75"
      />
      <SparkleCluster
        variant="single"
        className="pointer-events-none absolute top-20 right-7 h-8 w-8 opacity-80"
      />
      <SparkleCluster
        variant="pair"
        className="pointer-events-none absolute right-5 bottom-44 h-11 w-11 opacity-75"
      />

      <div className="relative z-10 mx-auto max-w-[360px] text-center">
        {/* Script Title */}
        <RevealSection>
          <h2 className="font-[family-name:var(--font-script)] text-[3.5rem] leading-[0.95] text-[#5B3320] -rotate-3">
            Save The
            <span className="block pl-6">Date!!!</span>
          </h2>
        </RevealSection>

        {/* Vintage Popcorn Bucket Illustration with Overlaid Couple Name */}
        <RevealSection delay={0.1} direction="scale">
          <div className="relative mx-auto mt-5 w-[268px] select-none">
            <img
              src={WEDDING_DATA.popcornImage}
              alt="Vintage popcorn bucket illustration for Fahri & Syarah"
              loading="lazy"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 48% 48% at 50% 50%, black 78%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 48% 48% at 50% 50%, black 78%, transparent 100%)',
              }}
              className="mx-auto w-full brightness-[1.09] contrast-[1.14] mix-blend-multiply"
            />
            <div className="pointer-events-none absolute inset-x-0 top-[59%] flex -translate-y-1/2 items-center justify-center">
              <span className="max-w-[78px] text-center font-[family-name:var(--font-script)] text-[1.12rem] leading-[1.05] text-[#5B3320]">
                Fahri &amp;
                <span className="block">Syarah</span>
              </span>
            </div>
          </div>
        </RevealSection>

        {/* Live Cinema Countdown */}
        <RevealSection delay={0.14}>
          <div className="mt-7 rounded-2xl border border-[#5B3320]/20 bg-[#EFE5D1]/70 px-4 py-4 shadow-sm">
            <p className="font-[family-name:var(--font-typewriter)] text-[10px] font-bold tracking-[0.22em] text-[#5B3320]/80 uppercase">
              {countdown.isPast
                ? 'Today Is The Premiere!'
                : 'Countdown To Premiere'}
            </p>

            <div className="mt-3 grid grid-cols-4 gap-2">
              {[
                { label: 'Hari', value: String(countdown.days) },
                { label: 'Jam', value: pad(countdown.hours) },
                { label: 'Menit', value: pad(countdown.minutes) },
                { label: 'Detik', value: pad(countdown.seconds) },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="overflow-hidden rounded-xl border border-[#5B3320]/20 bg-[#5B3320] py-2.5 text-[#FDF6EC] shadow-inner"
                >
                  <div className="relative flex h-7 items-center justify-center overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={unit.value}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.28, ease: CINEMA_EASE }}
                        className="font-[family-name:var(--font-marquee)] text-2xl leading-none tracking-wider text-[#F5D07A]"
                      >
                        {unit.value}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <p className="mt-1 font-[family-name:var(--font-typewriter)] text-[10px] tracking-wider text-[#FDF6EC]/80 uppercase">
                    {unit.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Add to Calendar Buttons */}
            <div className="mt-3.5 grid grid-cols-2 gap-2">
              <motion.a
                whileTap={{ scale: 0.96 }}
                href={getGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#113D36] px-3 py-2 text-[11px] font-semibold tracking-wide text-[#FDF6EC] transition-colors hover:bg-[#185249]"
              >
                <CalendarPlus className="h-3.5 w-3.5 text-[#F5D07A]" />
                <span>Google Calendar</span>
              </motion.a>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={downloadIcsFile}
                className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#5B3320]/35 bg-[#FDF6EC] px-3 py-2 text-[11px] font-semibold tracking-wide text-[#5B3320] transition-colors hover:bg-[#EFE5D1]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Simpan (.ics)</span>
              </motion.button>
            </div>
          </div>
        </RevealSection>

        {/* Sacred Quote (Surah Ar-Rum: 21) */}
        <RevealSection delay={0.18}>
          <blockquote className="mt-9 space-y-4">
            <p className="font-[family-name:var(--font-typewriter)] text-[0.83rem] leading-[1.85] text-[#5B3320]/90">
              {WEDDING_DATA.quote.text}
            </p>
            <footer className="inline-flex items-center gap-1.5 font-[family-name:var(--font-typewriter)] text-xs font-bold tracking-[0.06em] text-[#5B3320]">
              <SparkleCluster
                variant="single"
                animated={false}
                className="h-4 w-4"
              />
              <span>{WEDDING_DATA.quote.source}</span>
            </footer>
          </blockquote>
        </RevealSection>
      </div>
    </section>
  );
}
