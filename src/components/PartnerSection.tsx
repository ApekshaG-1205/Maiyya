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
  const { ref, visible } = useReveal<HTMLElement>(0.18);

  return (
    <section
      id="partner"
      ref={ref}
      className="section-screen relative w-full overflow-hidden bg-[#FBE2E2] py-12 sm:py-16 lg:py-[clamp(24px,4svh,52px)]"
    >
      {/* Full-bleed decorative pastel circles matching the reference blush surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[120px] -top-[160px] h-[340px] w-[340px] sm:-left-[90px] sm:-top-[175px] sm:h-[400px] sm:w-[400px] lg:-left-[5%] lg:-top-[22%] lg:h-[clamp(300px,24vw,430px)] lg:w-[clamp(300px,24vw,430px)] rounded-full bg-[#FAEAEA]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[110px] -bottom-[150px] z-0 min-[900px]:z-20 h-[280px] w-[280px] sm:-left-[80px] sm:-bottom-[150px] sm:h-[340px] sm:w-[340px] lg:-left-[3%] lg:-bottom-[18%] lg:h-[clamp(280px,24vw,440px)] lg:w-[clamp(280px,24vw,440px)] rounded-full bg-[#F7EAEA]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[45px] -bottom-[170px] z-0 min-[900px]:z-20 h-[250px] w-[250px] sm:left-[95px] sm:-bottom-[175px] sm:h-[320px] sm:w-[320px] lg:left-[8%] lg:-bottom-[24%] lg:h-[clamp(260px,22vw,410px)] lg:w-[clamp(260px,22vw,410px)] rounded-full bg-[#FFEFEF]"
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-30">
        <div className="page-container relative">
          <p className="absolute left-6 top-7 text-[14px] sm:text-[15px] lg:text-[16px] font-semibold uppercase tracking-[0.08em] text-[#5B7BE8] sm:left-10 sm:top-9 lg:left-[44px] lg:top-[clamp(24px,3.8svh,38px)]">
            Partner Pairing
          </p>
        </div>
      </div>

      <div className="page-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 min-[900px]:grid-cols-[54fr_46fr] min-[900px]:gap-8 lg:gap-12">
          {/* Left Illustration Stage (760:580 aspect locks couple and 3 floating badges in exact proportion) */}
          <div className="relative mx-auto w-full max-w-[640px] min-[900px]:max-w-none lg:max-h-[calc(100svh-var(--header-h)-64px)]">
            <div className="relative aspect-[760/580] w-full select-none">
              {/* Clean couple + yellow phone + dotted pink heart loop */}
              <img
                src="/assets/extracted/partner-couple-clean.png"
                alt="Partner holding a phone connected by a dotted pink heart line to a pregnant woman"
                className={`pointer-events-none absolute left-[14%] top-[19%] z-10 w-[72%] h-auto object-contain transition-all duration-700 ease-out ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                referrerPolicy="no-referrer"
              />

              {/* Floating badge 1: Your Journey */}
              <img
                src="/assets/aistudio/Your_Journey_be7cd88b.png"
                alt="Your Journey"
                className="partner-badge-a absolute left-[13%] top-[6.5%] z-30 w-[13.5%] aspect-square rounded-full ring-2 ring-white shadow-[0_10px_26px_rgba(46,34,64,0.08)] object-contain"
                referrerPolicy="no-referrer"
              />

              {/* Floating badge 2: Health Tips */}
              <img
                src="/assets/aistudio/Health_Tips_3d1f20db.png"
                alt="Health Tips"
                className="partner-badge-b absolute left-[68%] top-[4%] z-30 w-[13.5%] aspect-square rounded-full ring-2 ring-white shadow-[0_10px_26px_rgba(46,34,64,0.08)] object-contain"
                referrerPolicy="no-referrer"
              />

              {/* Floating badge 3: Baby Care */}
              <img
                src="/assets/aistudio/Baby_Care_5aca9df2.png"
                alt="Baby Care"
                className="partner-badge-c absolute left-[82.5%] top-[67.5%] z-30 w-[13.5%] aspect-square rounded-full ring-2 ring-white shadow-[0_10px_26px_rgba(46,34,64,0.08)] object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Content Column */}
          <div
            className={`relative z-30 mx-auto w-full max-w-[520px] min-[900px]:mx-0 min-[900px]:pl-4 lg:pl-8 reveal-up ${
              visible ? 'is-visible' : ''
            }`}
          >
            <h2 className="font-serif text-[38px] font-bold leading-[1.09] tracking-[-0.015em] text-[#272F56] sm:text-[48px] min-[900px]:text-[clamp(38px,min(4.1vw,7.4svh),60px)]">
              Bring your partner into the journey
            </h2>

            <p className="mt-5 max-w-[460px] text-[16.5px] leading-[1.52] text-[#333333] sm:text-[18px] min-[900px]:mt-[clamp(14px,2.5svh,24px)] min-[900px]:text-[clamp(16px,min(1.4vw,2.6svh),20px)]">
              Bring your partner along. Help them understand your journey and be there for you every step of the way.
            </p>

            <ol className="mt-7 space-y-4 min-[900px]:mt-[clamp(18px,3.2svh,30px)] min-[900px]:space-y-[clamp(10px,2svh,18px)]">
              {steps.map((step) => (
                <li
                  key={step.num}
                  className="flex items-center gap-3.5 text-[16.5px] font-medium leading-[1.45] sm:text-[17.5px] min-[900px]:text-[clamp(15.5px,min(1.3vw,2.4svh),18px)]"
                >
                  <span className="shrink-0 font-semibold tabular-nums text-[#537EF5]">
                    {step.num}
                  </span>
                  <span className="text-[#333333]">{step.label}</span>
                </li>
              ))}
            </ol>

            <button
              type="button"
              onClick={onSeePairingWorks}
              className="mt-8 inline-flex cursor-pointer items-center gap-1.5 text-[15.5px] font-medium text-[#F5587F] transition-colors hover:text-[#DF3E67] group min-[900px]:mt-[clamp(20px,3.8svh,34px)] min-[900px]:text-[clamp(15px,min(1.15vw,2.2svh),17px)]"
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
