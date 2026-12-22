import { ArrowUpRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

interface PartnerSectionProps {
  onSeePairingWorks: () => void;
}

const steps = [
  { num: '01', label: 'Create your invite' },
  { num: '02', label: 'Share your pairing code' },
  { num: '03', label: 'Connect in Maiya' },
];

export function PartnerSection({ onSeePairingWorks }: PartnerSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>(0.2);

  return (
    <section
      id="partner"
      ref={ref}
      className="w-full bg-[#FBE2E2] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
        {/* Left illustration seamlessly matching #FBE2E2 */}
        <div className="lg:col-span-7 relative flex items-end justify-center lg:justify-start order-2 lg:order-1 pt-4 lg:pt-0">
          <div className="relative w-full max-w-[780px] overflow-hidden">
            <img
              src="/assets/extracted/partner-scene.png"
              alt="Partner connecting with expecting mother through Maiya with Your Journey, Health Tips, and Baby Care badges"
              className="w-full h-auto block object-contain object-left-bottom select-none"
              referrerPolicy="no-referrer"
            />
            {/* Smooth wipe reveal mask over the dotted heart curve area on scroll */}
            <div
              aria-hidden="true"
              className={`pointer-events-none hidden lg:block absolute left-[43.5%] top-[21%] w-[22.5%] h-[39%] bg-[#FBE2E2] heart-wipe ${
                visible ? 'is-visible' : ''
              }`}
              style={{
                maskImage: 'radial-gradient(ellipse 92% 92% at 50% 50%, black 70%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 92% 92% at 50% 50%, black 70%, transparent 100%)',
              }}
            />
          </div>
        </div>

        {/* Right text & steps */}
        <div
          className={`lg:col-span-5 px-5 sm:px-8 lg:pl-[44px] lg:pr-[92px] pt-14 pb-8 lg:py-[96px] order-1 lg:order-2 reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          <h2 className="font-serif text-[36px] sm:text-[44px] lg:text-[52px] font-normal leading-[1.12] tracking-[-0.015em] text-[#262E57] max-w-[460px]">
            Bring your partner into the journey
          </h2>

          <p className="mt-5 lg:mt-6 text-[17px] lg:text-[18.5px] leading-[1.6] text-[#3B3646] max-w-[460px]">
            Bring your partner along. Help them understand your journey and be there for you every step of the way.
          </p>

          <ol className="mt-6 lg:mt-7 space-y-3.5">
            {steps.map((step) => (
              <li
                key={step.num}
                className="flex items-center gap-3.5 text-[16.5px] lg:text-[17.5px] leading-[1.45]"
              >
                <span className="font-medium text-[#5379F4] tabular-nums shrink-0">
                  {step.num}
                </span>
                <span className="text-[#2D2738]">{step.label}</span>
              </li>
            ))}
          </ol>

          <button
            type="button"
            onClick={onSeePairingWorks}
            className="mt-7 lg:mt-8 inline-flex items-center gap-1.5 text-[15.5px] font-medium text-[#F4587F] hover:text-[#DF3E67] transition-colors cursor-pointer group"
          >
            <span>See How Pairing Works</span>
            <ArrowUpRight className="w-[16px] h-[16px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
