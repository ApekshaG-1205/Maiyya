import { useState, useCallback, type CSSProperties, type MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { CurvedSparkle } from './CurvedSparkle';
import { useReveal } from '../hooks/useReveal';

export type JourneyKey = 'ttc' | 'pregnant' | 'new-mother';

interface JourneysSectionProps {
  onSelectJourney: (key: JourneyKey) => void;
}

interface JourneyCardProps {
  id: JourneyKey;
  bgClass: string;
  ambientClass: string;
  ambientGradient: string;
  phoneMotionClass: string;
  breathMotionClass: string;
  flowerAuraColor: string;
  title: string;
  description: string;
  cta: string;
  illustration: string;
  illustrationAlt: string;
  reverse?: boolean;
  flowerPosition: 'top-right' | 'bottom-right' | 'top-left';
  phoneOffsetClass?: string;
  phoneShadowOffsetClass?: string;
  illustrationClass?: string;
  particles: { top: string; left: string; size: number; delay: string; color: string }[];
  onSelect: () => void;
}

function JourneyCard({
  bgClass,
  ambientClass,
  ambientGradient,
  phoneMotionClass,
  breathMotionClass,
  flowerAuraColor,
  title,
  description,
  cta,
  illustration,
  illustrationAlt,
  reverse = false,
  flowerPosition,
  phoneOffsetClass = '',
  phoneShadowOffsetClass = '',
  illustrationClass = '',
  particles,
  onSelect,
}: JourneyCardProps) {
  const { ref, visible } = useReveal<HTMLElement>(0.12);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setParallax({ x: 0, y: 0 });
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

  return (
    <article
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative rounded-[28px] lg:rounded-[34px] overflow-hidden ${bgClass} min-h-[520px] lg:h-[534px] transition-shadow duration-500 ease-out hover:shadow-[0_22px_54px_rgba(46,34,64,0.06)] reveal-up ${
        visible ? 'is-visible' : ''
      }`}
    >
      {/* Delicate 10s seamless ambient light drift */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-[12%] ${ambientClass}`}
        style={{ background: ambientGradient }}
      />

      {/* Decorative soft white circular shapes with subtle depth parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 parallax-layer"
        style={bgShift}
      >
        {!reverse && flowerPosition === 'top-right' && (
          <>
            <div className="absolute -top-[185px] -right-[85px] w-[420px] h-[420px] rounded-full bg-white/75" />
            <div className="absolute -bottom-[205px] left-[220px] w-[450px] h-[450px] rounded-full bg-white/45" />
            <div className="absolute -bottom-[110px] -right-[65px] w-[300px] h-[300px] rounded-full bg-white/60" />
          </>
        )}

        {reverse && (
          <>
            <div className="absolute -top-[190px] -left-[90px] w-[430px] h-[430px] rounded-full bg-white/65" />
            <div className="absolute -bottom-[215px] -right-[60px] w-[440px] h-[440px] rounded-full bg-white/70" />
          </>
        )}

        {!reverse && flowerPosition === 'top-left' && (
          <>
            <div className="absolute -top-[185px] -left-[85px] w-[430px] h-[430px] rounded-full bg-white/80" />
            <div className="absolute -bottom-[175px] right-[18px] w-[420px] h-[420px] rounded-full bg-white/45" />
            <div className="absolute -bottom-[220px] left-[28%] w-[360px] h-[360px] rounded-full bg-white/40" />
          </>
        )}
      </div>

      {/* Barely-there floating light particles */}
      <div aria-hidden="true" className="pointer-events-none hidden lg:block absolute inset-0 z-10">
        {particles.map((p, idx) => (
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
          flowerPosition === 'top-right'
            ? 'top-[38px] right-[74px]'
            : flowerPosition === 'bottom-right'
              ? 'bottom-[40px] right-[74px]'
              : 'top-[40px] left-[86px]'
        }`}
        style={flowerShift}
      >
        <div
          className="absolute -inset-4 rounded-full blur-xl journey-flower-aura"
          style={{ background: flowerAuraColor }}
        />
        <img
          src="/assets/extracted/flower-pink.png"
          alt=""
          className="relative w-[64px] h-[64px] object-contain opacity-95 journey-flower-glow"
          style={{
            animationDelay:
              flowerPosition === 'top-right'
                ? '0s'
                : flowerPosition === 'bottom-right'
                  ? '-3.3s'
                  : '-6.1s',
          }}
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Desktop 3-part layout matching 3.png */}
      <div className="hidden lg:grid relative z-10 h-full grid-cols-12 items-center">
        {!reverse ? (
          <>
            {/* Text Left */}
            <div className="col-span-5 pl-[62px] pr-2 pb-4 self-center">
              <h3 className="font-serif text-[50px] font-normal leading-[1.12] tracking-[-0.015em] text-[#262E57]">
                {title}
              </h3>
              <p className="mt-4 text-[19px] leading-[1.48] text-[#4B4657] max-w-[440px]">
                {description}
              </p>
              <button
                type="button"
                onClick={onSelect}
                className="mt-7 inline-flex items-center gap-2.5 text-[16px] font-medium text-[#262E57] hover:text-[#F4587F] transition-colors cursor-pointer group/cta"
              >
                <span>{cta}</span>
                <ArrowRight className="w-[17px] h-[17px] transition-transform duration-200 group-hover/cta:translate-x-1" />
              </button>
            </div>

            {/* Curved sparkle left of phone */}
            <div className="pointer-events-none absolute left-[31.5%] bottom-[64px] z-10 parallax-layer" style={flowerShift}>
              <CurvedSparkle direction="left" />
            </div>

            {/* Floating Smartphone Centre with soft ambient shadow & parallax */}
            <div className="col-span-4 h-full flex items-end justify-center overflow-visible relative">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-[2px] w-[230px] h-[54px] rounded-full bg-[#2E2240]/35 blur-[22px] journey-phone-shadow ${phoneShadowOffsetClass}`}
              />
              <div className={`parallax-layer ${phoneOffsetClass}`} style={phoneShift}>
                <img
                  src="/assets/aistudio/Pregnancy_dashboard_preview_dcae90cb.png"
                  alt={`Maiya app screen for ${title}`}
                  className={`w-[348px] max-w-none h-auto object-contain select-none drop-shadow-[0_18px_28px_rgba(46,34,64,0.12)] ${phoneMotionClass}`}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Illustration Right with gentle breathing & depth parallax */}
            <div className="col-span-3 h-full flex items-end justify-end overflow-hidden">
              <div className="parallax-layer" style={charShift}>
                <img
                  src={illustration}
                  alt={illustrationAlt}
                  className={`select-none object-contain object-bottom ${breathMotionClass} ${illustrationClass}`}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Illustration Left with gentle breathing & depth parallax */}
            <div className="col-span-3 h-full flex items-end justify-start overflow-hidden">
              <div className="parallax-layer" style={charShift}>
                <img
                  src={illustration}
                  alt={illustrationAlt}
                  className={`select-none object-contain object-bottom ${breathMotionClass} ${illustrationClass}`}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Floating Smartphone Centre with soft ambient shadow & parallax */}
            <div className="col-span-4 h-full flex items-end justify-center overflow-visible relative">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-[2px] w-[230px] h-[54px] rounded-full bg-[#2E2240]/30 blur-[22px] journey-phone-shadow ${phoneShadowOffsetClass}`}
                style={{ animationDelay: '-3.2s' }}
              />
              <div className={`parallax-layer ${phoneOffsetClass}`} style={phoneShift}>
                <img
                  src="/assets/aistudio/Pregnancy_dashboard_preview_dcae90cb.png"
                  alt={`Maiya app screen for ${title}`}
                  className={`w-[348px] max-w-none h-auto object-contain select-none drop-shadow-[0_18px_28px_rgba(46,34,64,0.12)] ${phoneMotionClass}`}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Curved sparkle right of phone */}
            <div className="pointer-events-none absolute left-[52.5%] bottom-[68px] z-10 parallax-layer" style={flowerShift}>
              <CurvedSparkle direction="right" />
            </div>

            {/* Text Right */}
            <div className="col-span-5 pl-[56px] pr-[58px] pb-6 self-center">
              <h3 className="font-serif text-[50px] font-normal leading-[1.12] tracking-[-0.015em] text-[#262E57]">
                {title}
              </h3>
              <p className="mt-4 text-[19px] leading-[1.48] text-[#4B4657] max-w-[430px]">
                {description}
              </p>
              <button
                type="button"
                onClick={onSelect}
                className="mt-7 inline-flex items-center gap-2.5 text-[16px] font-medium text-[#262E57] hover:text-[#F4587F] transition-colors cursor-pointer group/cta"
              >
                <span>{cta}</span>
                <ArrowRight className="w-[17px] h-[17px] transition-transform duration-200 group-hover/cta:translate-x-1" />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Tablet / Mobile single-column stack: text -> phone -> illustration */}
      <div className="lg:hidden relative z-10 flex flex-col items-center text-center px-6 sm:px-10 pt-10 pb-0">
        <div className="max-w-[460px]">
          <h3 className="font-serif text-[34px] sm:text-[42px] font-normal leading-[1.14] text-[#262E57]">
            {title}
          </h3>
          <p className="mt-3.5 text-[16px] sm:text-[17.5px] leading-[1.52] text-[#4B4657]">
            {description}
          </p>
          <button
            type="button"
            onClick={onSelect}
            className="mt-5 inline-flex items-center gap-2 text-[15.5px] font-medium text-[#262E57] hover:text-[#F4587F] transition-colors cursor-pointer"
          >
            <span>{cta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-8 w-full max-w-[270px] sm:max-w-[300px] flex justify-center">
          <img
            src="/assets/aistudio/Pregnancy_dashboard_preview_dcae90cb.png"
            alt={`Maiya app screen for ${title}`}
            className={`w-full h-auto object-contain drop-shadow-[0_14px_26px_rgba(46,34,64,0.12)] ${phoneMotionClass}`}
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="mt-4 w-full flex justify-center">
          <img
            src={illustration}
            alt={illustrationAlt}
            className={`max-h-[240px] sm:max-h-[280px] w-auto object-contain object-bottom ${breathMotionClass}`}
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </article>
  );
}

export function JourneysSection({ onSelectJourney }: JourneysSectionProps) {
  const { ref, visible } = useReveal<HTMLHeadingElement>(0.2);

  return (
    <section id="features" className="w-full bg-white pt-14 sm:pt-16 lg:pt-[62px] pb-16 sm:pb-20 lg:pb-[104px]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[60px]">
        <h2
          ref={ref}
          className={`font-serif text-[30px] sm:text-[36px] lg:text-[40px] font-normal leading-[1.2] tracking-[-0.01em] text-[#2E2240] mb-10 lg:mb-[64px] reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          Choose Your Journey with <span className="text-[#F4587F]">Maiya</span>.
        </h2>

        <div className="space-y-12 lg:space-y-[80px]">
          <JourneyCard
            id="ttc"
            bgClass="bg-[#F5F4FD]"
            ambientClass="journey-ambient-ttc"
            ambientGradient="radial-gradient(circle at 28% 36%, rgba(255,255,255,0.68) 0%, rgba(139,108,246,0.06) 36%, rgba(245,244,253,0) 68%)"
            phoneMotionClass="journey-phone-ttc"
            breathMotionClass="journey-breath-couple"
            flowerAuraColor="radial-gradient(circle, rgba(244,88,127,0.34) 0%, rgba(255,220,232,0) 72%)"
            title="Trying to conceive"
            description="Track your cycle, understand your fertile window and get personalized tips."
            cta="Learn More"
            illustration="/assets/aistudio/Frame_35488_be84a1b9.png"
            illustrationAlt="Happy couple holding a positive pregnancy test"
            flowerPosition="top-right"
            phoneOffsetClass="translate-y-[26px] translate-x-[58px]"
            phoneShadowOffsetClass="translate-x-[48px]"
            illustrationClass="w-[290px] max-w-none translate-x-[6px] translate-y-[4px]"
            particles={[
              { top: '22%', left: '46%', size: 4, delay: '-1s', color: 'rgba(255,255,255,0.9)' },
              { top: '34%', left: '78%', size: 3.5, delay: '-4.2s', color: 'rgba(139,108,246,0.45)' },
              { top: '68%', left: '38%', size: 3, delay: '-7.1s', color: 'rgba(244,88,127,0.42)' },
              { top: '16%', left: '84%', size: 3, delay: '-2.6s', color: 'rgba(255,255,255,0.85)' },
            ]}
            onSelect={() => onSelectJourney('ttc')}
          />

          <JourneyCard
            id="pregnant"
            bgClass="bg-[#FBE2E2]"
            ambientClass="journey-ambient-pregnant"
            ambientGradient="radial-gradient(circle at 68% 42%, rgba(255,255,255,0.62) 0%, rgba(244,88,127,0.06) 38%, rgba(251,226,226,0) 70%)"
            phoneMotionClass="journey-phone-pregnant"
            breathMotionClass="journey-breath-pregnant"
            flowerAuraColor="radial-gradient(circle, rgba(244,88,127,0.38) 0%, rgba(255,232,238,0) 72%)"
            title="Pregnant"
            description="Get week-by-week updates, health tips and expert guidance throughout your pregnancy."
            cta="Explore More"
            illustration="/assets/aistudio/image_1_788f7c01.png"
            illustrationAlt="Smiling pregnant woman surrounded by gentle flowers"
            reverse
            flowerPosition="bottom-right"
            phoneOffsetClass="translate-y-[30px] -translate-x-[38px]"
            phoneShadowOffsetClass="-translate-x-[40px]"
            illustrationClass="w-[345px] max-w-none -translate-x-[18px] translate-y-[18px]"
            particles={[
              { top: '20%', left: '24%', size: 3.5, delay: '-2s', color: 'rgba(255,255,255,0.9)' },
              { top: '58%', left: '26%', size: 3, delay: '-5.5s', color: 'rgba(244,88,127,0.4)' },
              { top: '26%', left: '54%', size: 4, delay: '-8.2s', color: 'rgba(255,255,255,0.85)' },
              { top: '76%', left: '61%', size: 3, delay: '-0.8s', color: 'rgba(244,88,127,0.35)' },
            ]}
            onSelect={() => onSelectJourney('pregnant')}
          />

          <JourneyCard
            id="new-mother"
            bgClass="bg-[#EEF2FE]"
            ambientClass="journey-ambient-mother"
            ambientGradient="radial-gradient(circle at 60% 35%, rgba(255,255,255,0.72) 0%, rgba(83,121,244,0.06) 36%, rgba(238,242,254,0) 70%)"
            phoneMotionClass="journey-phone-mother"
            breathMotionClass="journey-breath-mother"
            flowerAuraColor="radial-gradient(circle, rgba(244,88,127,0.32) 0%, rgba(238,242,254,0) 72%)"
            title="New Mother"
            description="Get support for postpartum care, baby care tips and your well-being."
            cta="Discover More"
            illustration="/assets/aistudio/New_Mother_illustration_6fdac177.png"
            illustrationAlt="New mother gently cradling her baby"
            flowerPosition="top-left"
            phoneOffsetClass="translate-y-[28px] translate-x-[26px]"
            phoneShadowOffsetClass="translate-x-[22px]"
            illustrationClass="w-[318px] max-w-none -translate-x-[10px] translate-y-[4px]"
            particles={[
              { top: '24%', left: '22%', size: 3.5, delay: '-1.5s', color: 'rgba(255,255,255,0.92)' },
              { top: '28%', left: '72%', size: 4, delay: '-4.8s', color: 'rgba(83,121,244,0.38)' },
              { top: '64%', left: '66%', size: 3, delay: '-7.6s', color: 'rgba(255,255,255,0.88)' },
              { top: '70%', left: '34%', size: 3, delay: '-3.1s', color: 'rgba(83,121,244,0.34)' },
            ]}
            onSelect={() => onSelectJourney('new-mother')}
          />
        </div>
      </div>
    </section>
  );
}
