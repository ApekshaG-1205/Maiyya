import { useReveal } from '../hooks/useReveal';

export function PurposeSection() {
  const { ref, visible } = useReveal<HTMLElement>(0.2);

  return (
    <section
      id="about"
      ref={ref}
      className="section-screen w-full bg-[#FAFAFA] py-14 sm:py-16 lg:py-[clamp(36px,7svh,92px)]"
    >
      <div className="page-container">
        <div
          className={`grid grid-cols-1 lg:grid-cols-[260px_1fr] xl:grid-cols-[310px_1fr] items-start gap-4 lg:gap-10 reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          <p className="text-[14px] lg:text-[16px] font-semibold uppercase tracking-[0.06em] text-[#5379F4] lg:pt-[12px]">
            Our Purpose
          </p>

          <div>
            <h2 className="font-sans text-[32px] sm:text-[38px] lg:text-[clamp(36px,min(3.4vw,6svh),50px)] font-semibold leading-[1.18] tracking-[-0.02em] text-[#231D35]">
              Your wellbeing matters, too.
            </h2>
            <p className="mt-3.5 lg:mt-[clamp(12px,2svh,18px)] text-[17px] lg:text-[clamp(17px,min(1.4vw,2.5svh),21px)] leading-[1.55] text-[#3E3A47] max-w-[820px]">
              For every mother-to-be, Maiya makes room for your needs as you prepare for your baby.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
