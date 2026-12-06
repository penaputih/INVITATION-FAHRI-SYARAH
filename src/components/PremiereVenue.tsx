import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/wedding';
import { RevealSection, StaggerGroup, StaggerItem } from './RevealSection';

interface PremiereVenueProps {
  pulseKey?: number;
}

export function PremiereVenue({ pulseKey = 0 }: PremiereVenueProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING_DATA.venue.fullAddress);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = WEDDING_DATA.venue.fullAddress;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="venue"
      aria-label="Premiere Invitation and Venue Location"
      className="relative overflow-hidden bg-[#0C0908] text-[#FDF6EC]"
    >
      {/* Top Curtain & Red Velvet Seats Scene (PDF Page 2) */}
      <div className="relative flex min-h-[82dvh] flex-col items-center justify-center px-6 py-20 text-center">
        <img
          src={WEDDING_DATA.velvetSeatsImage}
          alt="Red velvet cinema theater seats"
          loading="lazy"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 26%, black 40%, black 58%, transparent 70%)',
            maskImage:
              'linear-gradient(to bottom, transparent 26%, black 40%, black 58%, transparent 70%)',
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-90"
        />
        {/* Soft vignette blending edges seamlessly into #0C0908 */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C0908] via-[#0C0908]/35 to-[#0C0908]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(12,9,8,0.22)_0%,rgba(12,9,8,0.75)_100%)]" />

        <StaggerGroup
          pulseKey={pulseKey}
          staggerDelay={0.14}
          className="relative z-10 mx-auto max-w-[330px] font-[family-name:var(--font-typewriter)] text-[1.08rem] leading-[1.85] tracking-[0.01em] text-[#FDF6EC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
        >
          <StaggerItem>
            <p className="mb-1 text-[#F5D07A]">Dear all,</p>
          </StaggerItem>
          <StaggerItem>
            <p>
              You are cordially invited to the premiere of our wedding, taking
              place on {WEDDING_DATA.dateLong}.
            </p>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-6">
              Your seat in the front row is reserved.
              <br />
              We can&apos;t wait to celebrate with you!
            </p>
          </StaggerItem>
        </StaggerGroup>
      </div>

      {/* Venue Address + Interactive Google Maps Block */}
      <div className="relative z-10 bg-gradient-to-b from-[#0C0908] via-[#130C0A] to-[#1A100D] px-5 pt-2 pb-16">
        <RevealSection
          pulseKey={pulseKey}
          direction="scale"
          className="mx-auto max-w-[380px] text-center"
        >
          {/* Vintage Hand-Drawn Location Pin Motif */}
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#F5D07A]/35 bg-[#1F120E]">
            <MapPin className="h-5 w-5 text-[#F5D07A]" />
          </div>

          <p className="font-[family-name:var(--font-typewriter)] text-[11px] tracking-[0.22em] text-[#F5D07A] uppercase">
            Premiere Venue
          </p>

          <h3 className="mt-2 font-[family-name:var(--font-condensed)] text-xl font-semibold tracking-wider text-[#FDF6EC] uppercase">
            {WEDDING_DATA.venue.name}
          </h3>

          <address className="mt-2 not-italic font-[family-name:var(--font-typewriter)] text-[0.84rem] leading-[1.7] text-[#F4EDD6]/90">
            {WEDDING_DATA.venue.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>

          {/* Interactive Google Maps Card */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-[#F5D07A]/30 bg-[#1B110E] p-2 shadow-[0_14px_34px_rgba(0,0,0,0.55)]">
            <div className="overflow-hidden rounded-xl bg-[#251813]">
              <iframe
                title={`Peta Lokasi ${WEDDING_DATA.venue.name} - Bandung`}
                src={WEDDING_DATA.venue.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[230px] w-full border-0"
                allowFullScreen
              />
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <motion.a
                whileTap={{ scale: 0.96 }}
                href={WEDDING_DATA.venue.mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#8B1E1A] px-3 py-2.5 text-xs font-semibold tracking-wide text-[#FDF6EC] transition-colors hover:bg-[#A82721]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#F5D07A]" />
                <span>Google Maps</span>
              </motion.a>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleCopyAddress}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#F5D07A]/35 bg-[#251712] px-3 py-2.5 text-xs font-semibold tracking-wide text-[#F4EDD6] transition-colors hover:border-[#F5D07A]/65 hover:bg-[#2F1D17]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#7EE0A3]" />
                    <span className="text-[#7EE0A3]">Alamat Disalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#F5D07A]" />
                    <span>Copy Address</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </RevealSection>
      </div>

      {/* Ticket-Edge Transition from Dark Cinema to Warm Cream Paper */}
      <div aria-hidden="true" className="relative h-7 w-full bg-[#1A100D]">
        <div
          className="absolute inset-x-0 bottom-0 h-4"
          style={{
            backgroundImage:
              'radial-gradient(circle at 12px 16px, #FDF6EC 10px, transparent 10.5px)',
            backgroundSize: '24px 16px',
            backgroundRepeat: 'repeat-x',
          }}
        />
      </div>
    </section>
  );
}
