import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  CreditCard,
  Gift,
  MessageCircle,
  Wallet,
} from 'lucide-react';
import { WEDDING_DATA } from '../data/wedding';
import { CINEMA_EASE, RevealSection } from './RevealSection';

interface WeddingGiftProps {
  pulseKey?: number;
}

export function WeddingGift({ pulseKey = 0 }: WeddingGiftProps) {
  const [activeTab, setActiveTab] = useState<'bank' | 'ewallet'>('bank');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredAccounts = WEDDING_DATA.giftAccounts.filter(
    (acc) => acc.type === activeTab,
  );

  const handleCopy = async (id: string, value: string) => {
    const cleanDigits = value.replace(/\s+/g, '');
    try {
      await navigator.clipboard.writeText(cleanDigits);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = cleanDigits;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 2400);
  };

  const whatsappUrl = `https://wa.me/${WEDDING_DATA.parcelWhatsApp.phoneNumber}?text=${encodeURIComponent(
    WEDDING_DATA.parcelWhatsApp.prefilledMessage,
  )}`;

  return (
    <section
      id="gift"
      aria-label="Wedding Gift and Digital Envelope"
      className="paper-grain relative overflow-hidden border-t border-[#5B3320]/15 px-6 py-16 text-[#5B3320]"
    >
      <RevealSection
        pulseKey={pulseKey}
        className="mx-auto max-w-[375px] text-center"
      >
        <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#5B3320]/25 bg-[#EFE5D1]">
          <Gift className="h-4 w-4 text-[#5B3320]" />
        </div>

        <h2 className="font-[family-name:var(--font-script)] text-[3.35rem] leading-none text-[#5B3320]">
          Wedding Gift
        </h2>

        {/* Verbatim Heartfelt Copy from PDF Page 6 */}
        <p className="mt-5 font-[family-name:var(--font-typewriter)] text-[0.8rem] leading-[1.85] text-[#5B3320]/90">
          Having you with us as the curtain rises on our forever is the most
          precious gift of all. We are endlessly grateful for your love and for
          making the journey to share this day with us.
        </p>
        <p className="mt-3 font-[family-name:var(--font-typewriter)] text-[0.8rem] leading-[1.85] text-[#5B3320]/90">
          If you would like to honor us with a gift, a contribution toward our
          next chapter together would mean so much. Thank you for your kindness,
          generosity, and presence in our lives.
        </p>

        {/* Animated Sliding Pill Tabs: Transfer Bank vs E-Wallet */}
        <div
          role="tablist"
          aria-label="Metode amplop digital"
          className="relative mt-7 grid grid-cols-2 gap-1 rounded-xl border border-[#5B3320]/20 bg-[#EFE5D1] p-1"
        >
          {(
            [
              { key: 'bank', label: 'Transfer Bank', icon: CreditCard },
              { key: 'ewallet', label: 'E-Wallet', icon: Wallet },
            ] as const
          ).map(({ key, label, icon: TabIcon }) => {
            const selected = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(key)}
                className={`relative flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  selected ? 'text-[#FDF6EC]' : 'text-[#5B3320]/80'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="gift-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 rounded-lg shadow-sm ${
                      key === 'bank' ? 'bg-[#5B3320]' : 'bg-[#113D36]'
                    }`}
                  />
                )}
                <TabIcon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Gift Account Cards with Smooth Crossfade & Slide */}
        <div className="mt-4 min-h-[268px] text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: activeTab === 'bank' ? -18 : 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: activeTab === 'bank' ? 18 : -18 }}
              transition={{ duration: 0.3, ease: CINEMA_EASE }}
              className="space-y-3.5"
            >
              {filteredAccounts.map((acc) => {
                const isCopied = copiedId === acc.id;
                return (
                  <div
                    key={acc.id}
                    className="relative overflow-hidden rounded-2xl border border-[#5B3320]/20 p-4 text-[#FDF6EC] shadow-md"
                    style={{ backgroundColor: acc.accentColor }}
                  >
                    {/* Decorative Ticket Notch Circles */}
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 -left-2.5 h-5 w-5 -translate-y-1/2 rounded-full bg-[#FDF6EC]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 -right-2.5 h-5 w-5 -translate-y-1/2 rounded-full bg-[#FDF6EC]"
                    />

                    <div className="flex items-center justify-between border-b border-dashed border-[#FDF6EC]/25 pb-2.5">
                      <span className="font-[family-name:var(--font-condensed)] text-base font-bold tracking-wider uppercase text-[#F5D07A]">
                        {acc.provider}
                      </span>
                      <span className="rounded-full border border-[#F5D07A]/40 px-2.5 py-0.5 font-[family-name:var(--font-typewriter)] text-[9px] tracking-[0.16em] text-[#F5D07A]">
                        {acc.badgeText}
                      </span>
                    </div>

                    <div className="mt-3 flex items-end justify-between gap-2">
                      <div>
                        <p className="font-[family-name:var(--font-typewriter)] text-[10px] tracking-wider text-[#FDF6EC]/70 uppercase">
                          No. Rekening / Akun
                        </p>
                        <p className="mt-0.5 font-[family-name:var(--font-typewriter)] text-lg font-bold tracking-wider text-[#FDF6EC]">
                          {acc.accountNumber}
                        </p>
                        <p className="mt-0.5 font-[family-name:var(--font-sans)] text-xs text-[#F4EDD6]/85">
                          a.n. {acc.accountHolder}
                        </p>
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.92 }}
                        onClick={() => handleCopy(acc.id, acc.accountNumber)}
                        className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#FDF6EC] px-3.5 py-2 text-xs font-semibold text-[#4E2A1E] shadow-sm transition-colors hover:bg-[#F5D07A]"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#113D36]" />
                            <span className="text-[#113D36]">Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Parcel / Physical Gift Box (Bottom of PDF Page 6) */}
        <div className="mt-9 rounded-2xl border border-dashed border-[#5B3320]/40 bg-[#EFE5D1]/65 px-5 py-5">
          <p className="font-[family-name:var(--font-typewriter)] text-[0.78rem] leading-[1.8] text-[#5B3320]/90">
            Sending a parcel for our premiere? Reach out to us on WhatsApp
            first, and we&apos;ll gladly send over our address.
          </p>
          <motion.a
            whileTap={{ scale: 0.96 }}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#113D36] px-6 py-2.5 text-xs font-semibold tracking-wide text-[#FDF6EC] shadow-sm transition-colors hover:bg-[#19574D]"
          >
            <MessageCircle className="h-4 w-4 text-[#F5D07A]" />
            <span>Konfirmasi Alamat via WhatsApp</span>
          </motion.a>
        </div>
      </RevealSection>
    </section>
  );
}
