import { Clapperboard } from 'lucide-react';
import { WEDDING_DATA } from '../data/wedding';

export function EndCreditsFooter() {
  return (
    <footer className="relative bg-[#0C0908] px-6 pt-14 pb-28 text-center text-[#FDF6EC]">
      <div className="mx-auto max-w-[320px] space-y-4">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#F5D07A]/35 bg-[#1B100D]">
          <Clapperboard className="h-4 w-4 text-[#F5D07A]" />
        </div>

        <p className="font-[family-name:var(--font-typewriter)] text-[10px] tracking-[0.28em] text-[#F5D07A]/80 uppercase">
          End Credits · See You At The Premiere
        </p>

        <h2 className="font-[family-name:var(--font-script)] text-[2.7rem] leading-none text-[#FDF6EC]">
          {WEDDING_DATA.coupleShort}
        </h2>

        <p className="font-[family-name:var(--font-typewriter)] text-[11px] leading-relaxed text-[#F4EDD6]/70">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.
        </p>

        <div className="pt-4">
          <div className="mx-auto h-px w-20 bg-[#F5D07A]/30" />
          <p className="mt-4 font-[family-name:var(--font-typewriter)] text-[10px] tracking-[0.2em] text-[#F4EDD6]/45 uppercase">
            {WEDDING_DATA.dateMarquee} · BANDUNG
          </p>
        </div>
      </div>
    </footer>
  );
}
