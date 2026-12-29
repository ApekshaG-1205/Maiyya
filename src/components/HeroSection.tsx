import { StoreBadges } from './StoreBadges';
import { CurvedSparkle } from './CurvedSparkle';

interface HeroSectionProps {
  onStoreSelect: (store: 'Google Play' | 'App Store') => void;
  onBeginJourney: () => void;
}

export function HeroSection({ onStoreSelect, onBeginJourney }: HeroSectionProps) {
  return (
    <section id="home" className="section-screen w-full bg-white pt-5 sm:pt-7 pb-10 lg:py-[clamp(14px,2.4svh,34px)] overflow-x-clip">
      <div className="page-container">
        {/* Top headline + avatars & store badges */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-7 lg:gap-10">
          <h1 className="font-serif text-[40px] sm:text-[52px] lg:text-[clamp(42px,min(4.3vw,7.4svh),62px)] font-normal leading-[1.12] lg:leading-[1.08] tracking-[-0.015em] text-[#2E2240] max-w-[860px]">
            Every step of motherhood,
            <br className="hidden sm:inline" /> with{' '}
            <span className="text-[#F4587F]">Maiya</span>.
          </h1>

          <div className="flex flex-col items-start lg:items-start lg:w-[300px] lg:pt-[10px] shrink-0">
            <img
              src="/assets/extracted/hero-avatars.png"
              alt="Mothers supported by Maiya"
              className="h-[46px] lg:h-[52px] w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <p className="mt-2.5 text-[13px] lg:text-[13.5px] leading-[1.4] text-[#5E5869]">
              Every journey is unique. You&apos;re not alone.
            </p>
            <div className="mt-3.5">
              <StoreBadges size="sm" onSelect={onStoreSelect} />
            </div>
          </div>
        </div>

        {/* Rounded blush panel with overlapping center phone */}
        <div className="relative mt-10 lg:mt-[clamp(18px,3svh,34px)]">
          {/* Floating flower above top edge of blush panel (right of phone) */}
          <img
            src="/assets/extracted/flower-pink.png"
            alt=""
            aria-hidden="true"
            className="hidden lg:block pointer-events-none select-none absolute -top-[22px] left-[61.5%] w-[38px] h-[38px] object-contain opacity-85 animate-float-flower z-20"
            referrerPolicy="no-referrer"
          />

          {/* Blush rounded surface */}
          <div className="relative hero-blush-surface rounded-[28px] lg:rounded-[34px] overflow-hidden min-h-[420px] lg:h-[clamp(370px,54svh,520px)] px-6 sm:px-10 lg:px-0 py-10 lg:py-0">
            {/* Soft white circles inside blush panel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[120px] -top-[185px] w-[470px] h-[470px] rounded-full bg-white/80"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[285px] -bottom-[175px] w-[355px] h-[355px] rounded-full bg-white/55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-[70px] -bottom-[130px] w-[260px] h-[260px] rounded-full bg-white/65"
            />

            {/* Floating pink flowers inside panel */}
            <img
              src="/assets/extracted/flower-pink.png"
              alt=""
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute top-[18px] left-[28px] w-[26px] h-[26px] object-contain opacity-80 animate-float-flower-alt"
              referrerPolicy="no-referrer"
            />
            <img
              src="/assets/extracted/flower-pink.png"
              alt=""
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute top-[46px] left-[30.5%] w-[58px] h-[58px] object-contain opacity-90 animate-float-flower"
              referrerPolicy="no-referrer"
            />
            <img
              src="/assets/extracted/flower-pink.png"
              alt=""
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute -bottom-[6px] right-[18px] w-[68px] h-[68px] object-contain opacity-90 animate-float-flower-alt"
              referrerPolicy="no-referrer"
            />

            {/* Curved line & sparkles between phone and right text */}
            <div className="hidden lg:block absolute left-[57.5%] bottom-[132px] z-10">
              <CurvedSparkle direction="right" />
            </div>

            {/* Inner 3-zone grid */}
            <div className="relative z-10 h-full grid grid-cols-1 lg:grid-cols-[1fr_290px_1fr] items-center lg:items-start gap-8 lg:gap-0">
              {/* Left copy */}
              <div className="lg:pt-[clamp(36px,6.4svh,68px)] lg:pl-[44px] max-w-[400px]">
                <p className="text-[17px] lg:text-[clamp(16px,min(1.3vw,2.3svh),18.5px)] leading-[1.48] text-[#4E485A]">
                  Every little change, every new beginning. Maiya is here with you, every step of the way.
                </p>
                <a
                  href="#features"
                  className="inline-block mt-6 lg:mt-[clamp(14px,2.4svh,24px)] text-[13px] font-semibold uppercase tracking-[0.04em] text-[#F4587F] hover:text-[#DF3E67] transition-colors"
                >
                  Explore Maiya
                </a>
              </div>

              {/* Mobile / tablet centered phone placeholder space */}
              <div className="flex justify-center lg:hidden">
                <img
                  src="/assets/extracted/hero-phone.png"
                  alt="Maiya pregnancy dashboard showing Week 12 Day 4"
                  className="w-[238px] sm:w-[258px] h-auto object-contain rounded-[34px] drop-shadow-[0_20px_38px_rgba(46,34,64,0.18)] animate-float-phone"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Spacer column on desktop for overlapping phone */}
              <div className="hidden lg:block" aria-hidden="true" />

              {/* Right copy */}
              <div className="lg:pt-[clamp(44px,8svh,90px)] lg:pl-[40px] lg:pr-[44px] max-w-[410px] lg:justify-self-end">
                <h2 className="font-serif text-[38px] sm:text-[42px] lg:text-[clamp(34px,min(3.2vw,5.4svh),48px)] font-normal leading-[1.06] tracking-[-0.015em] text-[#2E2240]">
                  Growing
                  <br />
                  together
                </h2>
                <p className="mt-4 lg:mt-[clamp(10px,1.8svh,18px)] text-[17px] lg:text-[clamp(16px,min(1.3vw,2.3svh),18.5px)] leading-[1.48] text-[#555060]">
                  Track your baby&apos;s growth through every stage of pregnancy.
                </p>
                <button
                  type="button"
                  onClick={onBeginJourney}
                  className="mt-6 lg:mt-[clamp(14px,2.6svh,26px)] inline-flex items-center justify-center h-[50px] lg:h-[clamp(44px,6svh,52px)] px-[28px] rounded-full bg-[#3666EE] hover:bg-[#2C58D6] text-white text-[16px] font-medium cursor-pointer transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_20px_rgba(54,102,238,0.22)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3666EE]"
                >
                  Begin Your Journey
                </button>
              </div>
            </div>
          </div>

          {/* Desktop overlapping phone above & slightly below the blush panel */}
          <div className="hidden lg:block pointer-events-none select-none absolute left-1/2 -translate-x-[53%] -top-[clamp(44px,7.6svh,78px)] z-20">
            <img
              src="/assets/extracted/hero-phone.png"
              alt="Maiya pregnancy dashboard showing Week 12 Day 4"
              className="h-[clamp(420px,64svh,610px)] w-auto max-w-none object-contain rounded-[36px] drop-shadow-[0_24px_46px_rgba(46,34,64,0.18)] animate-float-phone"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
