import {
  useState,
  useCallback,
  useRef,
  useEffect,
  type CSSProperties,
  type MouseEvent,
} from 'react';
import { ArrowRight } from 'lucide-react';
import { CurvedSparkle } from './CurvedSparkle';

export type JourneyKey = 'ttc' | 'pregnant' | 'new-mother';

interface JourneysSectionProps {
  onSelectJourney: (key: JourneyKey) => void;
}

interface JourneyData {
  id: JourneyKey;
  label: string;
  accentHex: string;
  plateGradient: string;
  bgClass: string;
  ambientClass: string;
  ambientGradient: string;
  phoneMotionClass: string;
  breathMotionClass: string;
  flowerAuraColor: string;
  title: string;
  description: string;
  cta: string;
  phoneImage: string;
  illustration: string;
  illustrationAlt: string;
  reverse?: boolean;
  flowerPosition: 'top-right' | 'bottom-right' | 'top-left';
  phoneOffsetClass?: string;
  phoneShadowOffsetClass?: string;
  illustrationClass?: string;
  particles: { top: string; left: string; size: number; delay: string; color: string }[];
}

const JOURNEY_CARDS: JourneyData[] = [
  {
    id: 'ttc',
    label: 'Trying to conceive',
    accentHex: '#8B6CF6',
    plateGradient: 'linear-gradient(135deg, #CFC3FF 0%, #8B6CF6 100%)',
    bgClass: 'bg-[#F5F4FD]',
    ambientClass: 'journey-ambient-ttc',
    ambientGradient:
      'radial-gradient(circle at 28% 36%, rgba(255,255,255,0.68) 0%, rgba(139,108,246,0.06) 36%, rgba(245,244,253,0) 68%)',
    phoneMotionClass: 'journey-phone-ttc',
    breathMotionClass: 'journey-breath-couple',
    flowerAuraColor: 'radial-gradient(circle, rgba(244,88,127,0.34) 0%, rgba(255,220,232,0) 72%)',
    title: 'Trying to conceive',
    description: 'Track your cycle, understand your fertile window and get personalized tips.',
    cta: 'Learn More',
    phoneImage: '/assets/aistudio/Pregnancy_dashboard_preview_8cafdb0e.png',
    illustration: '/assets/aistudio/Frame_35488_be84a1b9.png',
    illustrationAlt: 'Happy couple holding a positive pregnancy test',
    flowerPosition: 'top-right',
    phoneOffsetClass: 'translate-y-[26px] translate-x-[58px]',
    phoneShadowOffsetClass: 'translate-x-[48px]',
    illustrationClass: 'w-[290px] max-w-full translate-x-[6px] translate-y-[4px]',
    particles: [
      { top: '22%', left: '46%', size: 4, delay: '-1s', color: 'rgba(255,255,255,0.9)' },
      { top: '34%', left: '78%', size: 3.5, delay: '-4.2s', color: 'rgba(139,108,246,0.45)' },
      { top: '68%', left: '38%', size: 3, delay: '-7.1s', color: 'rgba(244,88,127,0.42)' },
      { top: '16%', left: '84%', size: 3, delay: '-2.6s', color: 'rgba(255,255,255,0.85)' },
    ],
  },
  {
    id: 'pregnant',
    label: 'Pregnant',
    accentHex: '#F4587F',
    plateGradient: 'linear-gradient(135deg, #FFB5C7 0%, #F4587F 100%)',
    bgClass: 'bg-[#FBE2E2]',
    ambientClass: 'journey-ambient-pregnant',
    ambientGradient:
      'radial-gradient(circle at 68% 42%, rgba(255,255,255,0.62) 0%, rgba(244,88,127,0.06) 38%, rgba(251,226,226,0) 70%)',
    phoneMotionClass: 'journey-phone-pregnant',
    breathMotionClass: 'journey-breath-pregnant',
    flowerAuraColor: 'radial-gradient(circle, rgba(244,88,127,0.38) 0%, rgba(255,232,238,0) 72%)',
    title: 'Pregnant',
    description:
      'Get week-by-week updates, health tips and expert guidance throughout your pregnancy.',
    cta: 'Explore More',
    phoneImage: '/assets/aistudio/Pregnancy_dashboard_preview_dcae90cb.png',
    illustration: '/assets/aistudio/image_1_788f7c01.png',
    illustrationAlt: 'Smiling pregnant woman surrounded by gentle flowers',
    reverse: true,
    flowerPosition: 'bottom-right',
    phoneOffsetClass: 'translate-y-[30px] -translate-x-[38px]',
    phoneShadowOffsetClass: '-translate-x-[40px]',
    illustrationClass: 'w-[345px] max-w-full -translate-x-[18px] translate-y-[18px]',
    particles: [
      { top: '20%', left: '24%', size: 3.5, delay: '-2s', color: 'rgba(255,255,255,0.9)' },
      { top: '58%', left: '26%', size: 3, delay: '-5.5s', color: 'rgba(244,88,127,0.4)' },
      { top: '26%', left: '54%', size: 4, delay: '-8.2s', color: 'rgba(255,255,255,0.85)' },
      { top: '76%', left: '61%', size: 3, delay: '-0.8s', color: 'rgba(244,88,127,0.35)' },
    ],
  },
  {
    id: 'new-mother',
    label: 'New Mother',
    accentHex: '#5379F4',
    plateGradient: 'linear-gradient(135deg, #B5CDFF 0%, #5379F4 100%)',
    bgClass: 'bg-[#EEF2FE]',
    ambientClass: 'journey-ambient-mother',
    ambientGradient:
      'radial-gradient(circle at 60% 35%, rgba(255,255,255,0.72) 0%, rgba(83,121,244,0.06) 36%, rgba(238,242,254,0) 70%)',
    phoneMotionClass: 'journey-phone-mother',
    breathMotionClass: 'journey-breath-mother',
    flowerAuraColor: 'radial-gradient(circle, rgba(244,88,127,0.32) 0%, rgba(238,242,254,0) 72%)',
    title: 'New Mother',
    description: 'Get support for postpartum care, baby care tips and your well-being.',
    cta: 'Discover More',
    phoneImage: '/assets/aistudio/Pregnancy_dashboard_preview__2__e13d4a15.png',
    illustration: '/assets/aistudio/New_Mother_illustration_6fdac177.png',
    illustrationAlt: 'New mother gently cradling her baby',
    flowerPosition: 'top-left',
    phoneOffsetClass: 'translate-y-[28px] translate-x-[26px]',
    phoneShadowOffsetClass: 'translate-x-[22px]',
    illustrationClass: 'w-[318px] max-w-full -translate-x-[10px] translate-y-[4px]',
    particles: [
      { top: '24%', left: '22%', size: 3.5, delay: '-1.5s', color: 'rgba(255,255,255,0.92)' },
      { top: '28%', left: '72%', size: 4, delay: '-4.8s', color: 'rgba(83,121,244,0.38)' },
      { top: '64%', left: '66%', size: 3, delay: '-7.6s', color: 'rgba(255,255,255,0.88)' },
      { top: '70%', left: '34%', size: 3, delay: '-3.1s', color: 'rgba(83,121,244,0.34)' },
    ],
  },
];

const COUNT = JOURNEY_CARDS.length;
const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

const RollingDigits = ({ value }: { value: number }) => (
  <span className="flex-digits" aria-hidden="true">
    {String(value)
      .padStart(2, '0')
      .split('')
      .map((digit, i) => (
        <span key={i} className="flex-digit">
          <span
            className="flex-digit-reel"
            style={{ transform: `translateY(${-Number(digit) * 10}%)` }}
          >
            {'0123456789'.split('').map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </span>
      ))}
  </span>
);

interface CardFaceProps {
  card: JourneyData;
  isActive: boolean;
  cardRef?: (el: HTMLDivElement | null) => void;
  plateRef?: (el: HTMLDivElement | null) => void;
  veilRef?: (el: HTMLDivElement | null) => void;
  sheenRef?: (el: HTMLDivElement | null) => void;
  staticMode?: boolean;
  onSelect: () => void;
}

function CardFace({
  card,
  isActive,
  cardRef,
  plateRef,
  veilRef,
  sheenRef,
  staticMode = false,
  onSelect,
}: CardFaceProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const specRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      if (!isActive || staticMode) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      setParallax({ x: px - 0.5, y: py - 0.5 });
      setHovered(true);
      if (specRef.current) {
        specRef.current.style.setProperty('--glass-lx', `${(px * 100).toFixed(1)}%`);
        specRef.current.style.setProperty('--glass-ly', `${(py * 100).toFixed(1)}%`);
      }
    },
    [isActive, staticMode]
  );

  const handleMouseLeave = useCallback(() => {
    setParallax({ x: 0, y: 0 });
    setHovered(false);
  }, []);

  const bgShift: CSSProperties = {
    transform: `translate3d(${parallax.x * -5}px, ${parallax.y * -4}px, 0)`,
  };
  const flowerShift: CSSProperties = {
    transform: `translate3d(${parallax.x * 7}px, ${parallax.y * 5}px, 0)`,
  };
  const charShift: CSSProperties = {
    transform: `translate3d(${parallax.x * 6}px, ${parallax.y * 3}px, 0)`,
  };
  const phoneShift: CSSProperties = {
    transform: `translate3d(${parallax.x * 11}px, ${parallax.y * 6}px, 0)`,
  };

  const flowerDelay =
    card.flowerPosition === 'top-right'
      ? '0s'
      : card.flowerPosition === 'bottom-right'
        ? '-3.3s'
        : '-6.1s';

  const slotClasses = [
    'journey-card-slot relative',
    staticMode ? '' : 'col-start-1 row-start-1',
  ]
    .filter(Boolean)
    .join(' ');

  const cardClasses = [
    'journey-stack-card relative rounded-[28px] lg:rounded-[34px] overflow-hidden min-h-[520px] sm:min-h-[540px] lg:h-[clamp(390px,calc(100svh-var(--header-h)-188px),560px)] lg:min-h-0',
    card.bgClass,
  ].join(' ');

  const plateDriftStyle: CSSProperties = staticMode
    ? {
        background: card.plateGradient,
        opacity: 0.28,
        transform: `rotate(${card.reverse ? '-1.8deg' : '1.8deg'}) translate3d(0, 6px, 0)`,
      }
    : {
        background: card.plateGradient,
      };

  return (
    <div ref={cardRef} className={slotClasses}>
      {/* Tilted pastel backing plate inspired by GlassIcons */}
      <div
        ref={plateRef}
        aria-hidden="true"
        className="journey-glass-plate"
        style={plateDriftStyle}
      />

      <article
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={card.title}
        className={cardClasses}
        style={{
          transform:
            !staticMode && isActive
              ? `translate3d(${(parallax.x * -3).toFixed(2)}px, ${(parallax.y * -2).toFixed(2)}px, 0)`
              : undefined,
          transition: hovered ? 'transform 180ms ease-out' : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
      {/* Delicate 10s seamless ambient light drift */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-[12%] ${card.ambientClass}`}
        style={{ background: card.ambientGradient }}
      />

      {/* Decorative soft white circular shapes with subtle depth parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 parallax-layer"
        style={bgShift}
      >
        {!card.reverse && card.flowerPosition === 'top-right' && (
          <>
            <div className="absolute -top-[185px] -right-[85px] w-[420px] h-[420px] rounded-full bg-white/75" />
            <div className="absolute -bottom-[205px] left-[220px] w-[450px] h-[450px] rounded-full bg-white/45" />
            <div className="absolute -bottom-[110px] -right-[65px] w-[300px] h-[300px] rounded-full bg-white/60" />
          </>
        )}

        {card.reverse && (
          <>
            <div className="absolute -top-[190px] -left-[90px] w-[430px] h-[430px] rounded-full bg-white/65" />
            <div className="absolute -bottom-[215px] -right-[60px] w-[440px] h-[440px] rounded-full bg-white/70" />
          </>
        )}

        {!card.reverse && card.flowerPosition === 'top-left' && (
          <>
            <div className="absolute -top-[185px] -left-[85px] w-[430px] h-[430px] rounded-full bg-white/80" />
            <div className="absolute -bottom-[175px] right-[18px] w-[420px] h-[420px] rounded-full bg-white/45" />
            <div className="absolute -bottom-[220px] left-[28%] w-[360px] h-[360px] rounded-full bg-white/40" />
          </>
        )}
      </div>

      {/* Barely-there floating light particles */}
      <div aria-hidden="true" className="pointer-events-none hidden lg:block absolute inset-0 z-10">
        {card.particles.map((p, idx) => (
          <span
            key={idx}
            className="absolute rounded-full journey-particle"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Soft flower glow aura + breeze-drifting decorative flower */}
      <div
        aria-hidden="true"
        className={`hidden lg:block pointer-events-none select-none absolute z-10 parallax-layer ${
          card.flowerPosition === 'top-right'
            ? 'top-[38px] right-[74px]'
            : card.flowerPosition === 'bottom-right'
              ? 'bottom-[40px] right-[74px]'
              : 'top-[40px] left-[86px]'
        }`}
        style={flowerShift}
      >
        <div
          className="absolute -inset-4 rounded-full blur-xl journey-flower-aura"
          style={{ background: card.flowerAuraColor }}
        />
        <img
          src="/assets/extracted/flower-pink.png"
          alt=""
          draggable={false}
          className="relative w-[64px] h-[64px] object-contain opacity-95 journey-flower-glow"
          style={{ animationDelay: flowerDelay }}
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Desktop 3-part layout preserving exact Maiya composition */}
      <div className="hidden lg:grid relative z-10 h-full grid-cols-12 items-center">
        {!card.reverse ? (
          <>
            <div className="col-span-5 pl-[44px] pr-5 pb-4 self-center">
              <h3 className="font-serif text-[clamp(34px,min(3.5vw,6svh),50px)] font-normal leading-[1.12] tracking-[-0.015em] text-[#262E57]">
                {card.title}
              </h3>
              <p className="mt-[clamp(10px,1.8svh,18px)] text-[clamp(16px,min(1.35vw,2.4svh),19px)] leading-[1.48] text-[#4B4657] max-w-[490px]">
                {card.description}
              </p>
              <button
                type="button"
                onClick={onSelect}
                tabIndex={isActive || staticMode ? 0 : -1}
                className="mt-[clamp(14px,2.8svh,28px)] inline-flex items-center gap-2.5 text-[16px] font-medium text-[#262E57] hover:text-[#F4587F] transition-colors cursor-pointer group/cta"
              >
                <span>{card.cta}</span>
                <ArrowRight className="w-[17px] h-[17px] transition-transform duration-200 group-hover/cta:translate-x-1" />
              </button>
            </div>

            <div
              className="pointer-events-none absolute left-[31.5%] bottom-[64px] z-10 parallax-layer"
              style={flowerShift}
            >
              <CurvedSparkle direction="left" />
            </div>

            <div className="col-span-4 h-full flex items-end justify-center overflow-visible relative">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-[2px] w-[230px] h-[54px] rounded-full bg-[#2E2240]/35 blur-[22px] journey-phone-shadow ${
                  card.phoneShadowOffsetClass ?? ''
                }`}
              />
              <div className={`h-full flex items-end parallax-layer ${card.phoneOffsetClass ?? ''}`} style={phoneShift}>
                <img
                  src={card.phoneImage}
                  alt={`Maiya app screen for ${card.title}`}
                  draggable={false}
                  className={`h-[92%] w-auto max-w-[300px] object-contain object-bottom select-none drop-shadow-[0_18px_28px_rgba(46,34,64,0.12)] ${card.phoneMotionClass}`}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="col-span-3 h-full flex items-end justify-end overflow-hidden">
              <div className="h-full flex items-end parallax-layer" style={charShift}>
                <img
                  src={card.illustration}
                  alt={card.illustrationAlt}
                  draggable={false}
                  className={`max-h-[94%] w-auto select-none object-contain object-bottom ${card.breathMotionClass} ${
                    card.illustrationClass ?? ''
                  }`}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="col-span-3 h-full flex items-end justify-start overflow-hidden">
              <div className="h-full flex items-end parallax-layer" style={charShift}>
                <img
                  src={card.illustration}
                  alt={card.illustrationAlt}
                  draggable={false}
                  className={`max-h-[96%] w-auto select-none object-contain object-bottom ${card.breathMotionClass} ${
                    card.illustrationClass ?? ''
                  }`}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="col-span-4 h-full flex items-end justify-center overflow-visible relative">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-[2px] w-[230px] h-[54px] rounded-full bg-[#2E2240]/30 blur-[22px] journey-phone-shadow ${
                  card.phoneShadowOffsetClass ?? ''
                }`}
                style={{ animationDelay: '-3.2s' }}
              />
              <div className={`h-full flex items-end parallax-layer ${card.phoneOffsetClass ?? ''}`} style={phoneShift}>
                <img
                  src={card.phoneImage}
                  alt={`Maiya app screen for ${card.title}`}
                  draggable={false}
                  className={`h-[96%] w-auto max-w-[348px] object-contain object-bottom select-none drop-shadow-[0_18px_28px_rgba(46,34,64,0.12)] ${card.phoneMotionClass}`}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div
              className="pointer-events-none absolute left-[52.5%] bottom-[68px] z-10 parallax-layer"
              style={flowerShift}
            >
              <CurvedSparkle direction="right" />
            </div>

            <div className="col-span-5 pl-10 pr-[44px] pb-6 self-center">
              <h3 className="font-serif text-[clamp(34px,min(3.5vw,6svh),50px)] font-normal leading-[1.12] tracking-[-0.015em] text-[#262E57]">
                {card.title}
              </h3>
              <p className="mt-[clamp(10px,1.8svh,18px)] text-[clamp(16px,min(1.35vw,2.4svh),19px)] leading-[1.48] text-[#4B4657] max-w-[490px]">
                {card.description}
              </p>
              <button
                type="button"
                onClick={onSelect}
                tabIndex={isActive || staticMode ? 0 : -1}
                className="mt-[clamp(14px,2.8svh,28px)] inline-flex items-center gap-2.5 text-[16px] font-medium text-[#262E57] hover:text-[#F4587F] transition-colors cursor-pointer group/cta"
              >
                <span>{card.cta}</span>
                <ArrowRight className="w-[17px] h-[17px] transition-transform duration-200 group-hover/cta:translate-x-1" />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Tablet / Mobile single-column layout inside same card stack */}
      <div className="lg:hidden relative z-10 h-full flex flex-col items-center justify-between text-center px-5 sm:px-8 pt-9 pb-0">
        <div className="max-w-[460px]">
          <h3 className="font-serif text-[32px] sm:text-[40px] font-normal leading-[1.14] text-[#262E57]">
            {card.title}
          </h3>
          <p className="mt-3 text-[15.5px] sm:text-[17px] leading-[1.52] text-[#4B4657]">
            {card.description}
          </p>
          <button
            type="button"
            onClick={onSelect}
            tabIndex={isActive || staticMode ? 0 : -1}
            className="mt-4 inline-flex items-center gap-2 text-[15.5px] font-medium text-[#262E57] hover:text-[#F4587F] transition-colors cursor-pointer"
          >
            <span>{card.cta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 w-full flex items-end justify-center gap-3 sm:gap-5">
          <div className="w-[155px] sm:w-[205px] shrink-0">
            <img
              src={card.phoneImage}
              alt={`Maiya app screen for ${card.title}`}
              draggable={false}
              className={`w-full h-auto object-contain drop-shadow-[0_14px_26px_rgba(46,34,64,0.12)] ${card.phoneMotionClass}`}
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-[130px] sm:w-[190px] shrink-0">
            <img
              src={card.illustration}
              alt={card.illustrationAlt}
              draggable={false}
              className={`max-h-[210px] sm:max-h-[260px] w-auto object-contain object-bottom ${card.breathMotionClass}`}
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Frosted glass rim bevel & soft inner edge shade */}
      <div aria-hidden="true" className="absolute inset-0 z-20 rounded-[inherit] journey-glass-rim" />

      {/* Pointer-tracked specular glass reflection */}
      {!staticMode && (
        <div
          ref={specRef}
          aria-hidden="true"
          className="absolute inset-0 z-20 rounded-[inherit] journey-glass-specular"
          style={{ opacity: isActive && hovered ? 1 : isActive ? 0.32 : 0 }}
        />
      )}

      {/* Subtle dispersion sheen swept across card strictly while scroll velocity is active */}
      {!staticMode && (
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 journey-dispersion-sheen opacity-0"
        />
      )}

      {/* Soft luminous veil on tucked cards to clarify front-to-back depth */}
      {!staticMode && (
        <div
          ref={veilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-white opacity-0"
        />
      )}
    </article>
    </div>
  );
}

export function JourneysSection({ onSelectJourney }: JourneysSectionProps) {
  const runwayRef = useRef<HTMLElement | null>(null);
  const clipRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const plateRefs = useRef<(HTMLDivElement | null)[]>([]);
  const veilRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sheenRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  // Pure scroll-driven overlapping stack engine with gentle damped smoothing
  useEffect(() => {
    if (reducedMotion) return;

    let alive = true;
    let rafId = 0;
    let lastTime = performance.now();
    let targetP = 0;
    let smoothP = 0;
    let lastActive = 0;
    let smoothVel = 0;

    const getScrollProgress = () => {
      const runway = runwayRef.current;
      if (!runway) return 0;
      const rect = runway.getBoundingClientRect();
      const stickyOffset = window.innerWidth >= 1024 ? 94 : 74;
      const scrollable = Math.max(1, rect.height - (window.innerHeight - stickyOffset));
      return clamp01((stickyOffset - rect.top) / scrollable);
    };

    const renderStack = (p: number, vel: number) => {
      const t1 = smoothstep(0.08, 0.44, p); // Pregnant rises over Trying to conceive
      const t2 = smoothstep(0.54, 0.90, p); // New Mother rises over Pregnant

      // Measure card height so incoming cards glide precisely from just below the viewport clip
      const baseCard = cardRefs.current[0];
      const cardH = baseCard ? baseCard.offsetHeight : 534;
      const riseDistance = cardH + 64;

      const energy = Math.min(1, vel * 9.5);
      const squeeze = energy * 0.028;

      // Update passive underline highlight showing active scroll stage
      const stage0 = progressBarRefs.current[0];
      const stage1 = progressBarRefs.current[1];
      const stage2 = progressBarRefs.current[2];
      if (stage0) {
        stage0.style.transform = `scaleX(${t1 < 0.5 ? 1 : 0})`;
        stage0.style.opacity = t1 < 0.5 ? '1' : '0';
      }
      if (stage1) {
        const show1 = t1 >= 0.5 && t2 < 0.5;
        stage1.style.transform = `scaleX(${show1 ? 1 : 0})`;
        stage1.style.opacity = show1 ? '1' : '0';
      }
      if (stage2) {
        const show2 = t2 >= 0.5;
        stage2.style.transform = `scaleX(${show2 ? 1 : 0})`;
        stage2.style.opacity = show2 ? '1' : '0';
      }

      // Card 0: Trying to conceive (base layer — tucks neatly behind Card 1, then deeper behind Card 2)
      const c0 = cardRefs.current[0];
      if (c0) {
        const y = -28 * t1 - 26 * t2;
        const z = -44 * t1 - 46 * t2;
        const scale = Math.max(0.84, 1 - 0.056 * t1 - 0.056 * t2 - squeeze * (1 - t1) * 0.4);
        const rotX = 1.2 * t1 + 1.0 * t2;
        c0.style.transform = `translate3d(0, ${y.toFixed(2)}px, ${z.toFixed(
          2
        )}px) scale(${scale.toFixed(4)}) rotateX(${rotX.toFixed(2)}deg)`;
        c0.style.zIndex = '10';
        c0.style.opacity = '1';
      }
      const v0 = veilRefs.current[0];
      if (v0) v0.style.opacity = (0.20 * t1 + 0.16 * t2).toFixed(3);
      const s0 = sheenRefs.current[0];
      if (s0) {
        s0.style.opacity = (energy * 0.35 * (1 - t1)).toFixed(3);
      }
      // Tilted glass backing plate swings softly out while active and tucks flat as it recedes
      const p0 = plateRefs.current[0];
      if (p0) {
        const active0 = 1 - t1;
        const swing0 = 0.6 + 1.5 * active0 + energy * 0.9;
        const ox0 = -8 * active0;
        const oy0 = 8 * active0;
        p0.style.transform = `translate3d(${ox0.toFixed(1)}px, ${oy0.toFixed(1)}px, 0) rotate(${swing0.toFixed(2)}deg) scale(${(0.985 + 0.015 * active0).toFixed(3)})`;
        p0.style.opacity = (0.30 * active0).toFixed(3);
      }

      // Card 1: Pregnant (rises smoothly over Card 0, then tucks neatly behind Card 2)
      const c1 = cardRefs.current[1];
      if (c1) {
        const y = (1 - t1) * riseDistance - 28 * t2;
        const z = -46 * t2;
        const scale = Math.max(0.88, 1 - 0.056 * t2 - squeeze * (1 - Math.abs(t1 - 0.5) * 2));
        const rotX = (1 - t1) * -2.2 + 1.2 * t2;
        const opacity = t1 <= 0.002 ? 0 : 1;
        c1.style.transform = `translate3d(0, ${y.toFixed(2)}px, ${z.toFixed(
          2
        )}px) scale(${scale.toFixed(4)}) rotateX(${rotX.toFixed(2)}deg)`;
        c1.style.zIndex = '20';
        c1.style.opacity = opacity.toFixed(3);
      }
      const v1 = veilRefs.current[1];
      if (v1) v1.style.opacity = (0.20 * t2).toFixed(3);
      const s1 = sheenRefs.current[1];
      if (s1) {
        const moving1 = Math.sin(t1 * Math.PI);
        s1.style.opacity = (energy * 0.72 * moving1).toFixed(3);
        s1.style.transform = `translate3d(${((0.5 - t1) * 28).toFixed(1)}px, 0, 0)`;
      }
      const p1 = plateRefs.current[1];
      if (p1) {
        const active1 = t1 * (1 - t2);
        const swing1 = -(0.6 + 1.5 * active1 + energy * 0.9);
        const ox1 = 8 * active1;
        const oy1 = 8 * active1;
        p1.style.transform = `translate3d(${ox1.toFixed(1)}px, ${oy1.toFixed(1)}px, 0) rotate(${swing1.toFixed(2)}deg) scale(${(0.985 + 0.015 * active1).toFixed(3)})`;
        p1.style.opacity = (0.32 * active1).toFixed(3);
      }

      // Card 2: New Mother (rises smoothly over Card 1 to complete the layered stack)
      const c2 = cardRefs.current[2];
      if (c2) {
        const y = (1 - t2) * riseDistance;
        const scale = Math.max(0.92, 1 - squeeze * (1 - Math.abs(t2 - 0.5) * 2));
        const rotX = (1 - t2) * -2.2;
        const opacity = t2 <= 0.002 ? 0 : 1;
        c2.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0px) scale(${scale.toFixed(
          4
        )}) rotateX(${rotX.toFixed(2)}deg)`;
        c2.style.zIndex = '30';
        c2.style.opacity = opacity.toFixed(3);
      }
      const v2 = veilRefs.current[2];
      if (v2) v2.style.opacity = '0';
      const s2 = sheenRefs.current[2];
      if (s2) {
        const moving2 = Math.sin(t2 * Math.PI);
        s2.style.opacity = (energy * 0.72 * moving2).toFixed(3);
        s2.style.transform = `translate3d(${((0.5 - t2) * 28).toFixed(1)}px, 0, 0)`;
      }
      const p2 = plateRefs.current[2];
      if (p2) {
        const active2 = t2;
        const swing2 = 0.6 + 1.5 * active2 + energy * 0.9;
        const ox2 = -8 * active2;
        const oy2 = 8 * active2;
        p2.style.transform = `translate3d(${ox2.toFixed(1)}px, ${oy2.toFixed(1)}px, 0) rotate(${swing2.toFixed(2)}deg) scale(${(0.985 + 0.015 * active2).toFixed(3)})`;
        p2.style.opacity = (0.30 * active2).toFixed(3);
      }

      const nextActive = t2 >= 0.5 ? 2 : t1 >= 0.5 ? 1 : 0;
      if (nextActive !== lastActive) {
        lastActive = nextActive;
        setActiveIndex(nextActive);
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!alive) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Smooth damped chase so mouse-wheel increments glide like liquid
      const lerp = 1 - Math.exp(-dt * 11.5);
      const prev = smoothP;
      smoothP += (targetP - smoothP) * lerp;
      const instVel = Math.abs(smoothP - prev) / dt;
      smoothVel += (instVel - smoothVel) * (1 - Math.exp(-dt * 12));

      if (Math.abs(targetP - smoothP) < 0.0004 && smoothVel < 0.001) {
        smoothP = targetP;
        smoothVel = 0;
        renderStack(smoothP, 0);
        return;
      }

      renderStack(smoothP, smoothVel);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!alive || rafId) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      targetP = getScrollProgress();
      startLoop();
    };

    // Initial sync
    targetP = getScrollProgress();
    smoothP = targetP;
    renderStack(smoothP, 0);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      alive = false;
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  // Accessible fallback when user prefers reduced motion
  if (reducedMotion) {
    return (
      <section id="features" className="w-full bg-white pt-12 sm:pt-14 lg:pt-[56px] pb-12 sm:pb-14 lg:pb-[56px]">
        <div className="page-container">
          <h2 className="font-serif text-[30px] sm:text-[36px] lg:text-[40px] font-normal leading-[1.2] tracking-[-0.01em] text-[#2E2240] mb-10 lg:mb-[52px]">
            Choose Your Journey with <span className="text-[#F4587F]">Maiya</span>.
          </h2>
          <div className="space-y-12 lg:space-y-[64px]">
            {JOURNEY_CARDS.map((card) => (
              <CardFace
                key={card.id}
                card={card}
                isActive
                staticMode
                onSelect={() => onSelectJourney(card.id)}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="features"
      ref={runwayRef}
      className="relative w-full bg-white h-[265vh] sm:h-[275vh] lg:h-[285vh]"
    >
      {/* Sticky viewport keeps the heading and overlapping card stack smoothly centered while scrolling */}
      <div className="sticky top-[74px] lg:top-[94px] min-h-[calc(100svh-74px)] lg:h-[calc(100svh-var(--header-h))] lg:min-h-0 w-full flex flex-col justify-center py-6 sm:py-8 lg:py-[clamp(12px,2svh,28px)]">
        <div className="page-container">
          {/* Heading row + non-interactive passive scroll progress labels */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-8 mb-3 lg:mb-[clamp(6px,1.4svh,16px)]">
            <h2 className="font-serif text-[30px] sm:text-[36px] lg:text-[clamp(30px,min(2.8vw,4.8svh),42px)] font-normal leading-[1.2] tracking-[-0.01em] text-[#2E2240]">
              Choose Your Journey with <span className="text-[#F4587F]">Maiya</span>.
            </h2>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-2 select-none">
              <div className="flex flex-wrap items-center gap-x-6 sm:gap-x-7 gap-y-1.5" aria-hidden="true">
                {JOURNEY_CARDS.map((card, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <span
                      key={card.id}
                      className={`relative pb-1.5 text-[14px] sm:text-[15px] font-medium transition-colors duration-300 whitespace-nowrap ${
                        isActive ? 'text-[#262E57]' : 'text-[#9A94A6]'
                      }`}
                    >
                      {card.label}
                      <span
                        ref={(el) => {
                          progressBarRefs.current[index] = el;
                        }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full transition-all duration-300 ease-out"
                        style={{
                          backgroundColor: card.accentHex,
                          opacity: index === 0 ? 1 : 0,
                          transform: index === 0 ? 'scaleX(1)' : 'scaleX(0)',
                          transformOrigin: 'left center',
                        }}
                      />
                    </span>
                  );
                })}
              </div>

              <span className="hidden sm:inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#8B8498] pb-1.5">
                <RollingDigits value={activeIndex + 1} />
                <span className="opacity-50">/</span>
                <span className="tabular-nums">{String(COUNT).padStart(2, '0')}</span>
              </span>
            </div>
          </div>

          {/* Inner clip frame keeps top tucked edges & tilted glass plates fully visible while clipping incoming rises below */}
          <div
            ref={clipRef}
            className="relative overflow-hidden pt-[62px] sm:pt-[66px] lg:pt-[clamp(42px,6.5svh,68px)] pb-12 lg:pb-[clamp(20px,3.2svh,44px)] -mx-4 sm:-mx-8 lg:-mx-10 px-4 sm:px-8 lg:px-10"
          >
            <div className="journey-stack-stage grid">
              {JOURNEY_CARDS.map((card, index) => (
                <CardFace
                  key={card.id}
                  card={card}
                  isActive={index === activeIndex}
                  cardRef={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  plateRef={(el) => {
                    plateRefs.current[index] = el;
                  }}
                  veilRef={(el) => {
                    veilRefs.current[index] = el;
                  }}
                  sheenRef={(el) => {
                    sheenRefs.current[index] = el;
                  }}
                  onSelect={() => onSelectJourney(card.id)}
                />
              ))}
            </div>
          </div>

          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {`${JOURNEY_CARDS[activeIndex].title}, card ${activeIndex + 1} of ${COUNT}`}
          </div>
        </div>
      </div>
    </section>
  );
}
