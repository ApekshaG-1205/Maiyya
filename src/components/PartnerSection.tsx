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
    <section id="partner" ref={ref} className="w-full overflow-hidden bg-white py-8 sm:py-10">
      <div className="page-container">
        <div className="relative mx-auto min-h-[610px] max-w-[1320px] overflow-hidden rounded-[28px] bg-[#FDF2F4] px-6 pb-8 pt-24 sm:px-10 sm:pb-10 min-[900px]:grid min-[900px]:grid-cols-[55fr_45fr] min-[900px]:items-center min-[900px]:px-10 min-[900px]:pb-10 min-[900px]:pt-[76px]">
          <p className="absolute left-6 top-8 text-[16px] font-semibold uppercase tracking-[0.08em] text-[#5B7BE8] sm:left-10 sm:top-10">
            Partner Pairing
          </p>

          <div className="flex items-center justify-center min-[900px]:h-full min-[900px]:pr-4">
            <img
              src="/assets/extracted/partner-pairing-illustration.png"
              alt="Partners connecting through a heart-shaped line, with a pregnant woman holding a phone"
              className="block h-auto max-h-[360px] w-full max-w-[600px] select-none object-contain min-[900px]:max-h-[470px]"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className={`mt-8 min-[900px]:mt-0 min-[900px]:pl-8 reveal-up ${visible ? 'is-visible' : ''}`}>
            <h2 className="max-w-[490px] font-sans text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#2A2340] sm:text-[44px] min-[900px]:text-[56px]">
              Bring your partner into the journey
            </h2>

            <p className="mt-5 max-w-[490px] text-[16px] leading-[1.5] text-[#5A4A66] min-[900px]:mt-6 min-[900px]:text-[20px]">
              Invite your partner to follow along, see how you’re feeling, know what’s coming and learn how to help. Because the best support starts with understanding.
            </p>

            <ol className="mt-6 space-y-5 min-[900px]:mt-7 min-[900px]:space-y-6">
              {steps.map((step) => (
                <li key={step.num} className="flex items-center gap-3 text-[16px] font-medium leading-[1.45]">
                  <span className="shrink-0 tabular-nums text-[#5B7BE8]">{step.num}</span>
                  <span className="text-[#2A2340]">{step.label}</span>
                </li>
              ))}
            </ol>

            <button
              type="button"
              onClick={onSeePairingWorks}
              className="ml-5 mt-7 inline-flex items-center gap-1.5 text-[15.5px] font-medium text-[#F4577F] transition-colors hover:text-[#DF3E67] cursor-pointer group"
            >
              <span>See How Pairing Works</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
