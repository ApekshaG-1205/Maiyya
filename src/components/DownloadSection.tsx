import { StoreBadges } from './StoreBadges';
import { useReveal } from '../hooks/useReveal';

interface DownloadSectionProps {
  onStoreSelect: (store: 'Google Play' | 'App Store') => void;
}

export function DownloadSection({ onStoreSelect }: DownloadSectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.16);

  return (
    <section className="w-full bg-white py-10 sm:py-12 lg:py-[42px]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[60px]">
        <div
          ref={ref}
          className={`download-gradient-surface rounded-[28px] lg:rounded-[34px] px-6 sm:px-10 lg:px-[46px] py-10 lg:py-0 lg:h-[440px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4 transition-transform duration-300 ease-out hover:-translate-y-0.5 reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          {/* Left column */}
          <div className="lg:col-span-6 lg:pr-4">
            <p className="text-[13.5px] lg:text-[14px] font-semibold uppercase tracking-[0.06em] text-[#8B6CF6]">
              The Maiya App
            </p>
            <h2 className="mt-3.5 lg:mt-4 font-serif text-[34px] sm:text-[42px] lg:text-[48px] font-normal leading-[1.12] tracking-[-0.015em] text-[#2E2240]">
              Take Maiya with you
            </h2>
            <p className="mt-3.5 lg:mt-4 text-[16.5px] lg:text-[18.5px] leading-[1.55] text-[#555060] max-w-[540px]">
              Through the first flutter, the long nights and every moment in between. Download Maiya and never face a step alone.
            </p>
            <div className="mt-6 lg:mt-7">
              <StoreBadges size="lg" onSelect={onStoreSelect} />
            </div>
          </div>

          {/* Right illustration */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-end lg:pr-[34px]">
            <img
              src="/assets/aistudio/A_softer_beginning___Maiya_illustration_9fd5c713.png"
              alt="Peaceful seated pregnant woman holding a blue flower"
              className="w-full max-w-[380px] sm:max-w-[430px] lg:max-w-[475px] h-auto object-contain select-none animate-float-phone"
              style={{ animationDuration: '8s' }}
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
