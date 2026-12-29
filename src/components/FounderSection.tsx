import { useReveal } from '../hooks/useReveal';

export function FounderSection() {
  const { ref, visible } = useReveal<HTMLElement>(0.15);

  return (
    <section
      id="founder"
      ref={ref}
      className="section-screen w-full bg-[#FAFAFA] pt-14 sm:pt-16 pb-8 sm:pb-10 lg:py-[clamp(12px,2.2svh,34px)] overflow-x-clip"
    >
      <div className="page-container">
        {/* Centered heading + hand-drawn pink underline with heart */}
        <div className={`flex flex-col items-center text-center reveal-up ${visible ? 'is-visible' : ''}`}>
          <h2 className="font-sans text-[30px] sm:text-[38px] lg:text-[clamp(28px,min(3.1vw,5svh),44px)] font-normal leading-[1.18] tracking-[-0.02em] text-[#141414]">
            <span className="font-bold italic">Hello,</span> I&apos;m Annusriya Tripathi.
          </h2>

          <svg
            aria-hidden="true"
            viewBox="0 0 420 56"
            fill="none"
            className="mt-1 w-[260px] sm:w-[340px] lg:w-[clamp(250px,28vw,400px)] lg:h-[clamp(24px,4svh,48px)] h-auto select-none pointer-events-none"
          >
            <defs>
              <linearGradient id="founderTitleFlourish" x1="0" y1="0" x2="420" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F9BFD3" stopOpacity="0.15" />
                <stop offset="22%" stopColor="#F4587F" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#F4587F" stopOpacity="1" />
                <stop offset="78%" stopColor="#F4587F" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#F9BFD3" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            <path
              d="M12 34 C72 6, 138 40, 198 37 C216 36, 232 16, 224 8 C217 1, 208 8, 208 16 C208 8, 198 2, 191 10 C184 18, 200 37, 222 38 C288 42, 348 8, 408 26"
              stroke="url(#founderTitleFlourish)"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Two columns: text left, portrait right on desktop; portrait above text on tablet/mobile */}
        <div className="mt-8 sm:mt-10 lg:mt-[clamp(10px,2.4svh,34px)] grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-10">
          {/* Text column */}
          <div
            className={`order-2 lg:order-1 lg:col-span-6 text-[#221D40] max-w-[650px] reveal-up ${
              visible ? 'is-visible' : ''
            }`}
          >
            <p className="text-[16.5px] sm:text-[18px] lg:text-[clamp(14.5px,min(1.35vw,2.2svh),19.5px)] leading-[1.52] lg:leading-[1.48]">
              MAIYA began with a conversation about the challenges women face during pregnancy finding reliable information, understanding their changing health needs and managing everyday wellness.
            </p>

            <p className="mt-6 lg:mt-[clamp(10px,1.9svh,22px)] text-[16.5px] sm:text-[18px] lg:text-[clamp(14.5px,min(1.35vw,2.2svh),19.5px)] leading-[1.52] lg:leading-[1.48]">
              It also highlighted how partners often want to be involved but don&apos;t always know how to offer meaningful support.
            </p>

            <p className="mt-6 lg:mt-[clamp(10px,1.9svh,22px)] text-[16.5px] sm:text-[18px] lg:text-[clamp(14.5px,min(1.35vw,2.2svh),19.5px)] leading-[1.52] lg:leading-[1.48]">
              That conversation sparked an idea: what if everything a woman needs to navigate motherhood could come together in one place?
            </p>

            <p className="mt-7 lg:mt-[clamp(14px,2.5svh,30px)] text-[24px] sm:text-[28px] lg:text-[clamp(21px,min(2.1vw,3.4svh),31px)] font-semibold leading-[1.24] tracking-[-0.015em] text-[#221D40]">
              That idea became{' '}
              <span className="font-serif italic font-medium text-[#F4587F]">MAIYA.</span>
            </p>

            <p className="mt-2.5 lg:mt-[clamp(6px,1svh,10px)] text-[16.5px] sm:text-[18px] lg:text-[clamp(14.5px,min(1.35vw,2.2svh),19.5px)] leading-[1.52] lg:leading-[1.48]">
              Because motherhood is not just about bringing a life into the world. It&apos;s about caring for the woman experiencing it.
            </p>

            <p className="mt-7 lg:mt-[clamp(14px,2.8svh,32px)] font-serif italic font-medium text-[20px] sm:text-[22px] lg:text-[clamp(18px,min(1.7vw,2.7svh),24px)] text-[#F4587F]">
              Founder, Maiya
            </p>
          </div>

          {/* Portrait column (single attached artwork containing frame, pin, label, blob, and strokes) */}
          <div
            className={`order-1 lg:order-2 lg:col-span-6 flex justify-center lg:justify-end reveal-up ${
              visible ? 'is-visible' : ''
            }`}
          >
            <img
              src="/assets/aistudio/Pinned_portrait_and_decorative_accents_1978132c.png"
              alt="Annusriya Tripathi, Founder of MAIYA"
              className="founder-pendulum w-auto h-auto max-w-[min(100%,360px)] sm:max-w-[min(100%,440px)] lg:max-w-full lg:max-h-[min(68svh,calc(100svh-var(--header-h)-182px))] object-contain select-none"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Wide flowing bottom pink line with heart in center */}
        <div className="mt-10 lg:mt-[clamp(8px,1.8svh,26px)] flex justify-center" aria-hidden="true">
          <svg
            viewBox="0 0 1320 96"
            fill="none"
            className="w-full h-auto max-h-[88px] lg:max-h-[clamp(30px,5svh,72px)] select-none pointer-events-none"
          >
            <defs>
              <linearGradient id="founderBottomFlourish" x1="0" y1="0" x2="1320" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F4587F" stopOpacity="0.45" />
                <stop offset="35%" stopColor="#F4587F" stopOpacity="0.82" />
                <stop offset="50%" stopColor="#F4587F" stopOpacity="0.95" />
                <stop offset="68%" stopColor="#F4587F" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#F78AB0" stopOpacity="0.65" />
              </linearGradient>
            </defs>
            <path
              d="M8 48 C172 10, 352 84, 548 76 C618 73, 668 58, 678 30 C684 14, 673 6, 663 14 C658 18, 656 26, 656 34 C655 24, 650 12, 640 12 C627 12, 622 26, 632 42 C645 62, 682 70, 742 56 C860 29, 1070 98, 1312 18"
              stroke="url(#founderBottomFlourish)"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
