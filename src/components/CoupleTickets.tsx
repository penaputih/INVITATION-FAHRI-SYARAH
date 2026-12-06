import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { WEDDING_DATA } from '../data/wedding';
import { CINEMA_EASE, RevealSection } from './RevealSection';
import { SparkleCluster } from './Sparkles';

interface TicketCardProps {
  roleLabel: string;
  fullName: string;
  subtitle: string;
  photo: string;
  instagramHandle: string;
  instagramUrl: string;
  position: 'top' | 'bottom';
}

function TicketHalf({
  roleLabel,
  fullName,
  subtitle,
  photo,
  instagramHandle,
  instagramUrl,
  position,
}: TicketCardProps) {
  return (
    <div
      className={`relative bg-[#6F422B] px-5 text-[#FDF6EC] ${
        position === 'top' ? 'pt-7 pb-6' : 'pt-6 pb-8'
      }`}
    >
      {/* Photo Frame */}
      <div className="overflow-hidden rounded-[6px] border-2 border-[#FDF6EC]/25 bg-[#3A2014] shadow-md">
        <img
          src={photo}
          alt={fullName}
          loading="lazy"
          className="aspect-[4/4.3] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
        />
      </div>

      {/* Cast Name & Subtitle */}
      <div className="mt-4 text-left">
        <h3 className="font-[family-name:var(--font-typewriter)] text-[0.94rem] font-bold leading-snug text-[#FDF6EC]">
          {fullName}
        </h3>
        <p className="mt-0.5 font-[family-name:var(--font-typewriter)] text-[0.8rem] text-[#F4EDD6]/85">
          {subtitle}
        </p>

        {/* Instagram Link */}
        <motion.a
          whileTap={{ scale: 0.95 }}
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#FDF6EC]/30 bg-[#56311E]/85 px-3 py-1 font-[family-name:var(--font-typewriter)] text-[11px] text-[#F5D07A] transition-colors hover:border-[#F5D07A] hover:bg-[#492918]"
        >
          <Instagram className="h-3.5 w-3.5" />
          <span>{instagramHandle}</span>
        </motion.a>
      </div>

      {/* Right-Aligned Premiere Date */}
      <p className="mt-4 text-right font-[family-name:var(--font-typewriter)] text-[11px] tracking-wide text-[#F4EDD6]/85">
        {WEDDING_DATA.dateTicket}
      </p>

      {/* Barcode + Role Stamp */}
      <div className="mt-4 flex flex-col items-start">
        <div
          aria-hidden="true"
          className="ticket-barcode h-9 w-[112px] opacity-90"
        />
        <p className="mt-1.5 font-[family-name:var(--font-typewriter)] text-[10px] tracking-[0.26em] text-[#FDF6EC]/90 uppercase">
          {roleLabel}
        </p>
      </div>
    </div>
  );
}

interface CoupleTicketsProps {
  pulseKey?: number;
}

export function CoupleTickets({ pulseKey = 0 }: CoupleTicketsProps) {
  return (
    <section
      id="couple"
      aria-label="The Cast: Bride and Groom"
      className="paper-grain relative overflow-hidden px-5 py-16 text-[#5B3320]"
    >
      {/* Decorative Sparkles matching PDF Page 4 */}
      <SparkleCluster
        variant="trio"
        className="pointer-events-none absolute top-10 right-4 h-12 w-12 opacity-80"
      />
      <SparkleCluster
        variant="single"
        className="pointer-events-none absolute top-40 left-3 h-7 w-7 opacity-75"
      />
      <SparkleCluster
        variant="trio"
        className="pointer-events-none absolute bottom-52 left-2 h-11 w-11 opacity-75"
      />
      <SparkleCluster
        variant="single"
        className="pointer-events-none absolute right-3 bottom-32 h-8 w-8 opacity-80"
      />

      <div className="relative z-10 mx-auto max-w-[330px]">
        {/* Section Eyebrow */}
        <RevealSection pulseKey={pulseKey} className="mb-8 text-center">
          <p className="font-[family-name:var(--font-typewriter)] text-[10px] font-bold tracking-[0.28em] text-[#5B3320]/70 uppercase">
            Starring In This Premiere
          </p>
          <h2 className="mt-1 font-[family-name:var(--font-script)] text-[3rem] leading-none text-[#5B3320]">
            The Cast
          </h2>
        </RevealSection>

        {/* Connected Dual Perforated Ticket Strip with Smooth Ticket Settle */}
        <motion.div
          key={`tickets-${pulseKey}`}
          initial={{ opacity: 0, y: 36, rotate: 0.8, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, rotate: -1.8, scale: 1 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.85, ease: CINEMA_EASE }}
          className="relative mx-auto w-[285px] drop-shadow-[0_18px_28px_rgba(78,42,30,0.22)] sm:w-[295px]"
        >
          {/* Top Scalloped Perforation */}
          <div
            aria-hidden="true"
            className="ticket-scallop-top h-2.5 w-full bg-[#6F422B]"
          />

          {/* Top Ticket: THE BRIDE */}
          <TicketHalf
            roleLabel={WEDDING_DATA.bride.label}
            fullName={WEDDING_DATA.bride.fullName}
            subtitle={WEDDING_DATA.bride.subtitle}
            photo={WEDDING_DATA.bride.photo}
            instagramHandle={WEDDING_DATA.bride.instagramHandle}
            instagramUrl={WEDDING_DATA.bride.instagramUrl}
            position="top"
          />

          {/* Middle Tear-Off Perforation Line */}
          <div
            aria-hidden="true"
            className="relative flex h-6 items-center justify-between bg-[#6F422B] px-1"
          >
            <span className="h-5 w-5 -translate-x-3 rounded-full bg-[#FDF6EC]" />
            <div className="flex flex-1 items-center justify-between px-1">
              {Array.from({ length: 7 }).map((_, i) => (
                <span
                  key={i}
                  className="h-3.5 w-3.5 rounded-full bg-[#FDF6EC]"
                />
              ))}
            </div>
            <span className="h-5 w-5 translate-x-3 rounded-full bg-[#FDF6EC]" />
          </div>

          {/* Bottom Ticket: THE GROOM */}
          <TicketHalf
            roleLabel={WEDDING_DATA.groom.label}
            fullName={WEDDING_DATA.groom.fullName}
            subtitle={WEDDING_DATA.groom.subtitle}
            photo={WEDDING_DATA.groom.photo}
            instagramHandle={WEDDING_DATA.groom.instagramHandle}
            instagramUrl={WEDDING_DATA.groom.instagramUrl}
            position="bottom"
          />

          {/* Bottom Scalloped Perforation */}
          <div
            aria-hidden="true"
            className="ticket-scallop-bottom h-2.5 w-full bg-[#6F422B]"
          />
        </motion.div>
      </div>
    </section>
  );
}
