import { useEffect, useRef } from 'react';
import { StoreBadges } from './StoreBadges';

interface HeroSectionProps {
  onStoreSelect: (store: 'Google Play' | 'App Store') => void;
  onBeginJourney: () => void;
  introActive?: boolean;
  introStarted?: boolean;
  introFastForward?: boolean;
}

const HEADLINE_WORDS = ['Every', 'step', 'of', 'motherhood,', 'with'];

const GROWTH_STAGES = [
  {
    src: '/assets/extracted/baby-stage-0.jpg',
    caption: 'It begins with one cell',
  },
  {
    src: '/assets/extracted/baby-stage-1.jpg',
    caption: 'Cells begin to divide',
  },
  {
    src: '/assets/extracted/baby-stage-2.jpg',
    caption: 'One becomes many',
  },
  {
    src: '/assets/extracted/baby-stage-3.jpg',
    caption: 'A tiny cluster forms',
  },
  {
    src: '/assets/extracted/baby-stage-4.jpg',
    caption: 'An embryo takes shape',
  },
  {
    src: '/assets/extracted/baby-stage-5.jpg',
    caption: 'Growing, little by little',
  },
  {
    src: '/assets/extracted/baby-stage-6.jpg',
    caption: 'Your little one',
  },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothStep = (v: number) => v * v * (3 - 2 * v);

function AsteriskIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-[18px] h-[18px]" aria-hidden="true">
      <path d="M12 3.5V20.5" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M4.6 7.75L19.4 16.25" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M19.4 7.75L4.6 16.25" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export function HeroSection({
  onStoreSelect,
  onBeginJourney,
  introActive = false,
  introStarted = false,
  introFastForward = false,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const heartRef = useRef<SVGSVGElement>(null);
  const noteLeftRef = useRef<HTMLDivElement>(null);
  const noteRightRef = useRef<HTMLDivElement>(null);
  const avatarsRef = useRef<HTMLDivElement>(null);
  const accentsRef = useRef<SVGSVGElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const worldImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const capRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const pin = pinRef.current;
    const bar = barRef.current;
    const stage = stageRef.current;
    const scaleEl = scaleRef.current;
    const phone = phoneRef.current;
    const intro = introRef.current;
    const heart = heartRef.current;
    const noteLeft = noteLeftRef.current;
    const noteRight = noteRightRef.current;
    const avatars = avatarsRef.current;
    const accents = accentsRef.current;
    const world = worldRef.current;
    const cap = capRef.current;

    if (!hero || !pin || !stage || !scaleEl || !phone || !intro || !world || !cap) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      if (bar) bar.style.transform = 'scaleX(0)';
      stage.style.transform = '';
      scaleEl.style.transform = '';
      phone.style.transform = '';
      intro.style.opacity = '1';
      intro.style.transform = '';
      world.style.opacity = '0';
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) {
        bar.style.transform = `scaleX(${clamp01(window.scrollY / docHeight).toFixed(4)})`;
      }

      const isDesktop = window.innerWidth >= 901;
      const headerOffset =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 0;
      const pinH = pin.offsetHeight || Math.max(600, window.innerHeight - headerOffset);
      const rect = hero.getBoundingClientRect();
      const scrollable = Math.max(1, hero.offsetHeight - pinH);
      const p = clamp01((headerOffset - rect.top) / scrollable);

      const a = smoothStep(clamp01(p / 0.2));
      const b = smoothStep(clamp01((p - 0.2) / 0.24));
      const c = smoothStep(clamp01((p - 0.44) / 0.18));
      const g = clamp01((p - 0.64) / 0.34);

      const phoneW = Math.max(1, phone.offsetWidth);
      const phoneH = Math.max(1, phone.offsetHeight);
      const mid = pinH / 2 - (stage.offsetTop + phoneH / 2);
      const big = Math.max(window.innerWidth / phoneW, window.innerHeight / phoneH) * 1.15;

      stage.style.transform = `translate3d(0, ${(mid * a).toFixed(2)}px, 0)`;
      stage.style.zIndex = a > 0.5 ? '20' : '10';

      // Upright at scrollY=0, gentle depth tilt into the 360deg Y-axis spin
      const tiltX = 18 * Math.sin(a * Math.PI);
      phone.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${(360 * b).toFixed(2)}deg)`;
      scaleEl.style.transform = `scale(${(1 + (big - 1) * c).toFixed(4)})`;

      intro.style.opacity = `${(1 - a).toFixed(4)}`;
      intro.style.transform = `translate3d(0, ${(-80 * a).toFixed(2)}px, 0)`;

      if (heart) {
        heart.style.opacity = `${(1 - a).toFixed(4)}`;
      }
      if (accents) {
        accents.style.opacity = `${(1 - a).toFixed(4)}`;
      }
      if (avatars) {
        const avOp = 1 - Math.max(a * 0.9, b);
        avatars.style.opacity = `${clamp01(avOp).toFixed(4)}`;
        avatars.style.transform = isDesktop
          ? `translate3d(${(b * 90).toFixed(2)}px, 0, 0)`
          : 'none';
      }

      if (noteLeft) {
        noteLeft.style.opacity = `${(1 - b).toFixed(4)}`;
        noteLeft.style.transform = `translate3d(${(-b * 240).toFixed(2)}px, 0, 0)`;
      }
      if (noteRight) {
        noteRight.style.opacity = `${(1 - b).toFixed(4)}`;
        noteRight.style.transform = `translate3d(${(b * 240).toFixed(2)}px, 0, 0)`;
      }

      const worldOpacity = clamp01((c - 0.6) / 0.4);
      world.style.opacity = `${worldOpacity.toFixed(4)}`;

      const activeIdx = Math.min(GROWTH_STAGES.length - 1, Math.floor(g * GROWTH_STAGES.length));
      for (let i = 0; i < GROWTH_STAGES.length; i += 1) {
        const img = worldImgRefs.current[i];
        if (img) {
          img.classList.toggle('is-on', i === activeIdx);
        }
      }
      cap.textContent = GROWTH_STAGES[activeIdx].caption;
    };

    const schedule = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  // Keep seamless compatibility with OpeningSplash choreography
  const timelineClass = !introActive
    ? ''
    : introFastForward
      ? 'hero-intro-fast'
      : introStarted
        ? 'hero-intro-play'
        : 'hero-intro-wait';

  const delayStyle = (ms: number): React.CSSProperties | undefined =>
    introActive && !introFastForward ? { animationDelay: `${ms}ms` } : undefined;

  return (
    <>
      {/* Fixed 3px pink scroll progress bar */}
      <div
        ref={barRef}
        aria-hidden="true"
        className="hero-scroll-progress fixed left-0 top-0 h-[3px] w-full bg-[#F4577F] z-50 pointer-events-none"
      />

      <section
        id="home"
        ref={heroRef}
        className={`relative w-full bg-white h-[460vh] motion-reduce:h-auto ${timelineClass}`}
      >
        <div
          ref={pinRef}
          className="sticky top-[var(--header-h)] h-[calc(100svh-var(--header-h))] min-h-[600px] motion-reduce:relative motion-reduce:top-0 motion-reduce:h-auto overflow-hidden flex flex-col items-center justify-start pt-[clamp(16px,2.8svh,34px)] pb-8 min-[901px]:pb-0 text-center bg-white"
        >
          {/* Full-width continuous pink heart line SVG (behind phone & cards) */}
          <svg
            ref={heartRef}
            aria-hidden="true"
            viewBox="0 0 1111 200"
            preserveAspectRatio="none"
            fill="none"
            className="hidden min-[901px]:block pointer-events-none select-none absolute left-1/2 -translate-x-1/2 top-[43%] w-screen h-[200px] z-[2]"
          >
            <defs>
              <linearGradient id="maiyaHeroHeartFade" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F4577F" stopOpacity="1" />
                <stop offset="56%" stopColor="#F4577F" stopOpacity="0.92" />
                <stop offset="72%" stopColor="#F4577F" stopOpacity="0.28" />
                <stop offset="86%" stopColor="#F4577F" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 170C120 90 220 150 300 100C360 62 390 20 350 14C325 10 310 35 312 55C305 25 270 10 258 35C245 70 300 100 400 75C520 45 640 170 760 150C900 125 990 60 1111 80"
              pathLength="1"
              stroke="url(#maiyaHeroHeartFade)"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={introActive ? 'hero-heart-path' : 'hero-heart-stroke'}
            />
          </svg>

          {/* Centered Intro Block */}
          <div ref={introRef} className="relative z-[12] px-4 sm:px-6 max-w-[1160px] mx-auto">
            <h1 className="font-serif text-[clamp(1.95rem,3.55vw,3.35rem)] font-normal leading-[1.12] tracking-[-0.015em] text-[#2E1F3E] m-0">
              {HEADLINE_WORDS.map((word, idx) => (
                <span key={`${word}-${idx}`}>
                  <span
                    className={introActive ? 'hero-intro-word' : undefined}
                    style={delayStyle(1600 + idx * 60)}
                  >
                    {word}
                  </span>{' '}
                </span>
              ))}
              <span
                className={introActive ? 'hero-intro-word' : undefined}
                style={delayStyle(1600 + HEADLINE_WORDS.length * 60)}
              >
                <span className="text-[#F4577F]">Maiya</span>
                <span className="text-[#2E1F3E]">.</span>
              </span>
            </h1>

            <div
              className={introActive ? 'hero-intro-fade-rise' : undefined}
              style={delayStyle(2050)}
            >
              <p className="mt-3 sm:mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.5] text-[#5E5869] max-w-[680px] mx-auto">
                Every little change, every new beginning. Maiya is here with you, every step of the way.
              </p>

              <button
                type="button"
                onClick={onBeginJourney}
                className="mt-4 sm:mt-5 inline-flex items-center justify-center h-[46px] px-[28px] rounded-full bg-[#3A66EB] hover:bg-[#2F58D6] text-white text-[15px] font-medium cursor-pointer transition-all duration-300 hover:-translate-y-[3px] shadow-[0_10px_24px_rgba(58,102,235,0.28)] hover:shadow-[0_14px_28px_rgba(58,102,235,0.35)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A66EB]"
              >
                Begin Your Journey
              </button>
            </div>
          </div>

          {/* Centered 3D Phone Stage with anchored floating note cards & top-right pink accent strokes */}
          <div
            ref={stageRef}
            className="hero-3d-stage relative z-[10] mt-[clamp(22px,3.8svh,40px)] flex items-center justify-center"
          >
            {/* Three small pink accent strokes at top-right corner of the phone */}
            <svg
              ref={accentsRef}
              aria-hidden="true"
              viewBox="0 0 60 56"
              fill="none"
              className={`hidden min-[901px]:block pointer-events-none select-none absolute -top-[28px] -right-[54px] w-[50px] h-[46px] z-[15] ${
                introActive ? 'hero-intro-detail' : ''
              }`}
              style={delayStyle(2950)}
            >
              <path d="M10 28 L18 8" stroke="#F4587F" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M22 34 L42 16" stroke="#F4587F" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M29 44 L50 37" stroke="#F4587F" strokeWidth="3.2" strokeLinecap="round" />
            </svg>

            {/* Left lower floating note card (anchored cleanly to phone left edge) */}
            <div
              ref={noteLeftRef}
              className="hidden min-[901px]:block absolute -left-[228px] bottom-[44px] z-[18] pointer-events-none"
            >
              <div
                className={introActive ? 'hero-intro-detail' : undefined}
                style={delayStyle(2850)}
              >
                <div className="hero-note-bob flex items-center gap-3.5 w-[258px] rounded-[18px] bg-[#F4F1FE] px-[16px] py-[14px] text-left shadow-[0_20px_42px_rgba(70,35,70,0.11)]">
                  <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(123,92,250,0.12)]">
                    <AsteriskIcon color="#7B5CFA" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14.5px] font-semibold leading-[1.25] text-[#2E1F3E] m-0">
                      Small moments.
                    </p>
                    <p className="mt-0.5 text-[12px] leading-[1.35] text-[#5E5869] m-0">
                      A little more peace of mind.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right upper floating note card (anchored cleanly to phone right edge) */}
            <div
              ref={noteRightRef}
              className="hidden min-[901px]:block absolute -right-[236px] top-[76px] z-[18] pointer-events-none"
            >
              <div
                className={introActive ? 'hero-intro-detail' : undefined}
                style={delayStyle(2920)}
              >
                <div className="hero-note-bob-delayed flex items-center gap-3.5 w-[258px] rounded-[18px] bg-[#FCF2F5] px-[16px] py-[14px] text-left shadow-[0_20px_42px_rgba(70,35,70,0.11)]">
                  <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(244,87,127,0.14)]">
                    <AsteriskIcon color="#F4577F" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14.5px] font-semibold leading-[1.25] text-[#2E1F3E] m-0">
                      Growing, together.
                    </p>
                    <p className="mt-0.5 text-[12px] leading-[1.35] text-[#5E5869] m-0">
                      One beautiful week at a time.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Scale wrapper for scroll zoom into the 7-stage world */}
            <div ref={scaleRef} className="hero-3d-preserve will-change-transform">
              {/* Entrance wrapper isolated from scroll rotation transform */}
              <div
                className={`hero-3d-preserve ${introActive ? 'hero-phone-enter' : ''}`}
                style={introActive && !introFastForward ? { animationDelay: '1900ms' } : undefined}
              >
                {/* 3D Phone */}
                <div
                  ref={phoneRef}
                  className="hero-3d-preserve hero-phone-dims relative w-[220px] h-[456px] will-change-transform"
                >
                  {/* Front Face */}
                  <div className="hero-phone-face bg-[#2d1828]">
                    <img
                      src="/assets/extracted/baby-stage-1.jpg"
                      alt="Maiya app showing dividing cells at the beginning of a baby's growth"
                      className="w-full h-full object-cover object-[70%_50%]"
                      referrerPolicy="no-referrer"
                    />
                    {/* Subtle readability scrims */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2E1629]/45 via-transparent to-[#2E1629]/45"
                    />

                    {/* Minimal status bar + Dynamic Island */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[11px] left-[22px] right-[20px] flex items-center justify-between text-white"
                    >
                      <span className="text-[10.5px] font-semibold tracking-[0.01em] leading-none">
                        9:41
                      </span>
                      <span className="h-[19px] w-[70px] rounded-full bg-[#110f17] -ml-1" />
                      <span className="flex items-center gap-[3px]">
                        <span className="inline-block h-[9px] w-[16px] rounded-[2.5px] border border-white/85 p-[1.2px]">
                          <span className="block h-full w-full rounded-[1px] bg-white" />
                        </span>
                        <span className="inline-block h-[4px] w-[1.5px] rounded-r bg-white/85" />
                      </span>
                    </div>

                    {/* Inside-phone heading matching desired hero screenshot */}
                    <div className="pointer-events-none absolute top-[46px] left-[18px] right-[18px] text-left text-white">
                      <h2 className="font-serif text-[21px] min-[901px]:text-[24px] font-normal leading-[1.12] tracking-[-0.01em] m-0 drop-shadow-[0_2px_10px_rgba(46,22,41,0.35)]">
                        Watch your
                        <br />
                        little one grow
                      </h2>
                      <p className="mt-1 text-[10px] min-[901px]:text-[10.5px] leading-[1.3] text-white/90 m-0 drop-shadow-[0_1px_6px_rgba(46,22,41,0.35)]">
                        3D baby visuals, with Maiya
                      </p>
                    </div>

                    {/* Bottom caption + home indicator bar */}
                    <p className="pointer-events-none absolute bottom-[22px] left-0 right-0 text-center font-serif text-[12px] min-[901px]:text-[13px] text-white/95 m-0 drop-shadow-[0_1px_8px_rgba(46,22,41,0.45)]">
                      Cells begin to divide
                    </p>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-[8px] left-1/2 -translate-x-1/2 h-[4px] w-[86px] rounded-full bg-white/85"
                    />
                  </div>

                  {/* Back Face */}
                  <div className="hero-phone-face hero-phone-back flex items-center justify-center">
                    <span className="font-serif text-[2.4rem] font-normal tracking-[-0.01em] text-white">
                      Maiya
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lower-right avatars + tagline + store badges (stacked cleanly on mobile) */}
          <div
            ref={avatarsRef}
            className={`relative z-[14] mt-7 min-[901px]:mt-0 min-[901px]:absolute min-[901px]:right-[clamp(24px,6vw,96px)] min-[901px]:bottom-[clamp(26px,5.8svh,68px)] flex flex-col items-center min-[901px]:items-start text-center min-[901px]:text-left ${
              introActive ? 'hero-intro-detail' : ''
            }`}
            style={delayStyle(2980)}
          >
            <img
              src="/assets/extracted/hero-avatars.png"
              alt="Mothers supported by Maiya"
              className="h-[44px] min-[901px]:h-[48px] w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <p className="mt-2 text-[12.5px] min-[901px]:text-[13px] leading-[1.4] text-[#5E5869] m-0">
              Every journey is unique. You&apos;re not alone.
            </p>
            <div className="mt-3">
              <StoreBadges size="sm" onSelect={onStoreSelect} />
            </div>
          </div>

          {/* Full-screen 7-stage embryo/baby growth zoom world */}
          <div
            ref={worldRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[30] opacity-0 bg-[#3a1c35] text-white"
          >
            {GROWTH_STAGES.map((stageItem, idx) => (
              <img
                key={stageItem.src}
                ref={(el) => {
                  worldImgRefs.current[idx] = el;
                }}
                src={stageItem.src}
                alt=""
                className={`hero-world-img ${idx === 0 ? 'is-on' : ''}`}
                referrerPolicy="no-referrer"
              />
            ))}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#2a1226]/70 via-transparent to-[#2a1226]/20"
            />
            <div className="absolute left-[6vw] bottom-[10vh] max-w-[560px] text-left [text-shadow:0_2px_20px_#3a1c35]">
              <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] font-normal leading-[1.12] text-white m-0">
                Watch your{' '}
                <em className="italic text-[#FFC0CF]">little one</em> grow
              </h2>
              <p ref={capRef} className="mt-3 text-[16px] sm:text-[18px] text-white/92 m-0">
                {GROWTH_STAGES[0].caption}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
