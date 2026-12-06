/**
 * Background music controller supporting:
 * 1. Official YouTube IFrame Player API (preloaded during Cover Gate so
 *    tapping "Open Invitation" starts playback synchronously inside the user gesture).
 * 2. Fallback to local MP3 (`/audio/bgm.mp3`) or gentle Web Audio synth if YouTube fails.
 */

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  unMute: () => void;
  mute: () => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
        onError?: (event: { data: number }) => void;
      };
    },
  ) => YTPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

type PlaybackListener = (playing: boolean) => void;

class CinemaAudioController {
  private ytPlayer: YTPlayer | null = null;
  private ytReady = false;
  private ytLoading = false;
  private ytFailed = false;
  private ytVideoId: string | null = null;
  private pendingPlay = false;

  private audioEl: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private stepIndex = 0;
  private isPlaying = false;
  private usingFallback = false;
  private listener: PlaybackListener | null = null;

  private readonly melodyNotes: Array<[number, number]> = [
    [349.23, 174.61],
    [440.0, 261.63],
    [523.25, 329.63],
    [659.25, 349.23],
    [523.25, 293.66],
    [440.0, 220.0],
    [587.33, 293.66],
    [523.25, 261.63],
    [466.16, 233.08],
    [587.33, 293.66],
    [698.46, 349.23],
    [587.33, 329.63],
    [523.25, 261.63],
    [440.0, 246.94],
    [392.0, 196.0],
    [440.0, 261.63],
  ];

  setPlaybackListener(cb: PlaybackListener | null): void {
    this.listener = cb;
  }

  private notify(playing: boolean): void {
    this.isPlaying = playing;
    this.listener?.(playing);
  }

  /**
   * Preload YouTube IFrame Player while the user is viewing the Cover Gate
   * so clicking "Open Invitation" triggers playVideo() synchronously.
   */
  preloadYouTube(videoId: string): void {
    if (!videoId || this.ytReady || this.ytLoading || this.ytFailed) return;

    this.ytVideoId = videoId;
    this.ytLoading = true;

    const mountPlayer = () => {
      if (!window.YT?.Player || !this.ytVideoId) return;

      let host = document.getElementById('yt-bgm-host');
      if (!host) {
        host = document.createElement('div');
        host.id = 'yt-bgm-host';
        host.setAttribute('aria-hidden', 'true');
        Object.assign(host.style, {
          position: 'fixed',
          bottom: '0',
          left: '0',
          width: '1px',
          height: '1px',
          opacity: '0.001',
          pointerEvents: 'none',
          overflow: 'hidden',
          zIndex: '-1',
        });
        document.body.appendChild(host);
      }

      this.ytPlayer = new window.YT.Player(host, {
        width: 1,
        height: 1,
        videoId: this.ytVideoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          modestbranding: 1,
          playsinline: 1,
          playlist: this.ytVideoId,
          rel: 0,
          enablejsapi: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: ({ target }) => {
            this.ytReady = true;
            this.ytLoading = false;
            target.setVolume(60);

            if (this.pendingPlay) {
              this.pendingPlay = false;
              target.unMute();
              target.playVideo();
            }
          },
          onStateChange: ({ data, target }) => {
            if (!window.YT) return;
            if (data === window.YT.PlayerState.PLAYING) {
              this.notify(true);
            } else if (data === window.YT.PlayerState.PAUSED) {
              this.notify(false);
            } else if (data === window.YT.PlayerState.ENDED) {
              target.seekTo(0, true);
              target.playVideo();
            }
          },
          onError: () => {
            this.ytFailed = true;
            this.ytLoading = false;
            this.ytReady = false;
            if (this.pendingPlay || this.isPlaying) {
              this.pendingPlay = false;
              void this.playFallback();
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      mountPlayer();
      return;
    }

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      mountPlayer();
    };

    if (!document.getElementById('yt-iframe-api-script')) {
      const script = document.createElement('script');
      script.id = 'yt-iframe-api-script';
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        this.ytFailed = true;
        this.ytLoading = false;
        if (this.pendingPlay) {
          this.pendingPlay = false;
          void this.playFallback();
        }
      };
      document.head.appendChild(script);
    }
  }

  /**
   * Call synchronously inside a click/tap handler (e.g. "Open Invitation" or MusicToggle).
   */
  play(youtubeId?: string, fallbackAudioUrl?: string): boolean {
    if (fallbackAudioUrl) {
      this.fallbackUrl = fallbackAudioUrl;
    }

    if (youtubeId && !this.ytFailed) {
      if (this.ytReady && this.ytPlayer) {
        this.ytPlayer.unMute();
        this.ytPlayer.setVolume(60);
        this.ytPlayer.playVideo();
        this.notify(true);
        return true;
      }

      // Queue playback as soon as preloaded YT player finishes initializing
      this.pendingPlay = true;
      this.preloadYouTube(youtubeId);
      this.notify(true);
      return true;
    }

    void this.playFallback();
    return true;
  }

  pause(): void {
    this.pendingPlay = false;

    if (this.ytReady && this.ytPlayer && !this.ytFailed) {
      this.ytPlayer.pauseVideo();
    }

    if (this.audioEl) {
      this.audioEl.pause();
    }

    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }

    if (this.masterGain && this.audioCtx) {
      const now = this.audioCtx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.12);
    }

    this.notify(false);
  }

  private fallbackUrl = '/audio/bgm.mp3';

  private async playFallback(): Promise<void> {
    if (!this.usingFallback) {
      try {
        if (!this.audioEl) {
          const el = new Audio(this.fallbackUrl);
          el.loop = true;
          el.volume = 0.4;
          this.audioEl = el;
        }
        await this.audioEl.play();
        this.notify(true);
        return;
      } catch {
        this.usingFallback = true;
      }
    }

    this.startSynth();
  }

  private startSynth(): void {
    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;

      if (!this.audioCtx) {
        this.audioCtx = new AudioContextCtor();
        this.masterGain = this.audioCtx.createGain();
        this.masterGain.gain.value = 0.0001;

        const filter = this.audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 1400;

        this.masterGain.connect(filter);
        filter.connect(this.audioCtx.destination);
      }

      if (this.audioCtx.state === 'suspended') {
        void this.audioCtx.resume();
      }

      if (this.masterGain) {
        const now = this.audioCtx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.11, now, 0.4);
      }

      this.notify(true);
      this.playNextNote();

      if (this.loopTimer !== null) {
        window.clearInterval(this.loopTimer);
      }
      this.loopTimer = window.setInterval(() => {
        if (this.isPlaying) {
          this.playNextNote();
        }
      }, 950);
    } catch {
      this.notify(false);
    }
  }

  private playNextNote(): void {
    if (!this.audioCtx || !this.masterGain) return;

    const [topFreq, bassFreq] =
      this.melodyNotes[this.stepIndex % this.melodyNotes.length];
    this.stepIndex += 1;

    const now = this.audioCtx.currentTime;

    const triggerTone = (freq: number, peakGain: number, duration: number) => {
      if (!this.audioCtx || !this.masterGain) return;
      const osc = this.audioCtx.createOscillator();
      const noteGain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(peakGain, now + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + duration + 0.05);
    };

    triggerTone(topFreq, 0.6, 1.4);
    triggerTone(topFreq * 2, 0.12, 0.8);
    triggerTone(bassFreq, 0.35, 1.7);
  }
}

export const cinemaAudio = new CinemaAudioController();
