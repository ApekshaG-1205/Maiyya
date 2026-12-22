import { useReveal } from '../hooks/useReveal';

export function PurposeSection() {
  const { ref, visible } = useReveal<HTMLElement>(0.2);

  return (
    <section
      id="about"
      ref={ref}
      className="w-full bg-[#FAFAFA] py-16 sm:py-20 lg:py-[92px]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[102px]">
        <div
          className={`grid grid-cols-1 lg:grid-cols-[310px_1fr] items-start gap-4 lg:gap-10 reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          <p className="text-[14px] lg:text-[16px] font-semibold uppercase tracking-[0.06em] text-[#5379F4] lg:pt-[12px]">
            Our Purpose
          </p>

          <div>
            <h2 className="font-sans text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#231D35]">
              Your wellbeing matters, too.
            </h2>
            <p className="mt-3.5 lg:mt-4 text-[17px] lg:text-[18.5px] leading-[1.55] text-[#3E3A47] max-w-[780px]">
              For every mother-to-be, Maiya makes room for your needs as you prepare for your baby.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
