import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  CinemaNavbar,
  NAV_ITEMS,
  type NavItemConfig,
} from './components/CinemaNavbar';
import { CoupleTickets } from './components/CoupleTickets';
import { EndCreditsFooter } from './components/EndCreditsFooter';
import { MarqueeHero } from './components/MarqueeHero';
import { MusicToggle } from './components/MusicToggle';
import { PremiereVenue } from './components/PremiereVenue';
import { SaveTheDate } from './components/SaveTheDate';
import {
  SceneTransitionOverlay,
  type ActiveSceneToast,
} from './components/SceneTransitionOverlay';
import { TimelineAndAttire } from './components/TimelineAndAttire';
import { WeddingGift } from './components/WeddingGift';
import { WEDDING_DATA } from './data/wedding';
import { cinemaAudio } from './utils/audioPlayer';

function parseGuestNameFromUrl(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('to') || params.get('guest');
    if (!raw) return null;
    const cleaned = raw.trim().slice(0, 60);
    return cleaned.length > 0 ? cleaned : null;
  } catch {
    return null;
  }
}

export function App() {
  const guestName = useMemo(() => parseGuestNameFromUrl(), []);
  const [isOpened, setIsOpened] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  // Smooth Cinema Menu Transition State
  const [activeNavId, setActiveNavId] = useState<string>('home');
  const [isNavigating, setIsNavigating] = useState(false);
  const [isVeilVisible, setIsVeilVisible] = useState(false);
  const [sceneToast, setSceneToast] = useState<ActiveSceneToast | null>(null);
  const [scenePulses, setScenePulses] = useState<Record<string, number>>({});

  const timersRef = useRef<number[]>([]);

  const clearTransitionTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  useEffect(() => clearTransitionTimers, [clearTransitionTimers]);

  // Preload YouTube BGM player on mount so clicking Open Invitation plays immediately
  useEffect(() => {
    cinemaAudio.setPlaybackListener(setIsPlayingMusic);
    if (WEDDING_DATA.bgmYouTubeId) {
      cinemaAudio.preloadYouTube(WEDDING_DATA.bgmYouTubeId);
    }
    return () => {
      cinemaAudio.setPlaybackListener(null);
    };
  }, []);

  // Strictly lock scrolling while Marquee Opening Gate has not been opened
  useEffect(() => {
    if (!isOpened) {
      document.body.classList.add('invitation-locked');
      window.scrollTo(0, 0);
    } else {
      document.body.classList.remove('invitation-locked');
    }

    return () => {
      document.body.classList.remove('invitation-locked');
    };
  }, [isOpened]);

  /**
   * Cinema Scene Transition when switching navbar menus or entering the theater:
   */
  const handleCinemaNavigate = useCallback(
    (item: NavItemConfig) => {
      const target = document.getElementById(item.id);
      if (!target) return;

      clearTransitionTimers();
      setActiveNavId(item.id);
      setIsNavigating(true);
      setIsVeilVisible(true);
      setSceneToast({
        id: item.id,
        sceneNumber: item.sceneNumber,
        title: item.sceneTitle,
        nonce: Date.now(),
      });

      const tJump = window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
        setScenePulses((prev) => ({
          ...prev,
          [item.id]: (prev[item.id] ?? 0) + 1,
        }));
      }, 200);

      const tLiftVeil = window.setTimeout(() => {
        setIsVeilVisible(false);
      }, 270);

      const tUnlockSpy = window.setTimeout(() => {
        setIsNavigating(false);
      }, 650);

      const tHideToast = window.setTimeout(() => {
        setSceneToast(null);
      }, 1550);

      timersRef.current.push(tJump, tLiftVeil, tUnlockSpy, tHideToast);
    },
    [clearTransitionTimers],
  );

  const handleOpenInvitation = () => {
    if (isOpened) return;

    cinemaAudio.play(WEDDING_DATA.bgmYouTubeId, WEDDING_DATA.bgmAudioUrl);
    document.body.classList.remove('invitation-locked');
    setIsOpened(true);

    // Smoothly step inside the theater (Scene 02: Premiere Venue) right after opening
    handleCinemaNavigate(NAV_ITEMS[1]);
  };

  const handleToggleMusic = () => {
    if (isPlayingMusic) {
      cinemaAudio.pause();
    } else {
      cinemaAudio.play(WEDDING_DATA.bgmYouTubeId, WEDDING_DATA.bgmAudioUrl);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-[100dvh] w-full justify-center bg-[#070504]">
        {/* Mobile-First Centered Frame (max 460px on desktop, 100% on phones) */}
        <main className="relative w-full max-w-[460px] overflow-x-clip bg-[#0C0908] shadow-[0_0_80px_rgba(0,0,0,0.9)]">
          {/* Cinema Scene Crossfade Veil & Top Scene Slate Indicator */}
          <SceneTransitionOverlay
            isVeilVisible={isVeilVisible}
            sceneToast={sceneToast}
          />

          {/* Floating BGM Toggle (Visible after Invitation is opened) */}
          <MusicToggle
            visible={isOpened}
            isPlaying={isPlayingMusic}
            onToggle={handleToggleMusic}
          />

          {/* Section 1: Cinema Marquee Opening Gate & Hero (PDF Page 1) */}
          <MarqueeHero
            guestName={guestName}
            isOpened={isOpened}
            pulseKey={scenePulses.home ?? 0}
            onOpen={handleOpenInvitation}
            onScrollToVenue={() => handleCinemaNavigate(NAV_ITEMS[1])}
          />

          {/* Remaining Invitation Content — Strictly Locked Until Open Invitation Is Clicked */}
          <div
            aria-hidden={!isOpened}
            {...(!isOpened ? ({ inert: '' } as Record<string, string>) : {})}
          >
            {/* Section 2: Premiere Invitation & Venue + Maps (PDF Page 2 + Maps) */}
            <PremiereVenue pulseKey={scenePulses.venue ?? 0} />

            {/* Section 3: Save The Date, Popcorn, Countdown & Ayat (PDF Page 3) */}
            <SaveTheDate />

            {/* Section 4: The Cast — Bride & Groom Ticket Stubs (PDF Page 4) */}
            <CoupleTickets pulseKey={scenePulses.couple ?? 0} />

            {/* Section 5: Our Timeline (Showtimes) & Attire Palette (PDF Page 5) */}
            <TimelineAndAttire pulseKey={scenePulses.event ?? 0} />

            {/* Section 6: Wedding Gift — Bank, E-Wallet & Parcel (PDF Page 6 + Gift) */}
            <WeddingGift pulseKey={scenePulses.gift ?? 0} />

            {/* Closing End Credits */}
            <EndCreditsFooter />
          </div>

          {/* Themed Cinema Floating Bottom Navbar (Visible after Invitation is opened) */}
          <CinemaNavbar
            visible={isOpened}
            activeId={activeNavId}
            isNavigating={isNavigating}
            onActiveChange={setActiveNavId}
            onNavigate={handleCinemaNavigate}
          />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
