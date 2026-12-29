import { ArrowUp } from 'lucide-react';

interface FooterSectionProps {
  onOpenFaqs: () => void;
  onOpenPartner: () => void;
  onOpenLegal: (kind: 'privacy' | 'terms' | 'cookies' | 'support') => void;
}

export function FooterSection({
  onOpenFaqs,
  onOpenPartner,
  onOpenLegal,
}: FooterSectionProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-white pt-6 sm:pt-8 lg:pt-[clamp(18px,3svh,34px)] pb-8 lg:pb-[clamp(20px,3.2svh,40px)]">
      <div className="page-container">
        <div className="bg-[#110F16] text-white rounded-[28px] lg:rounded-[34px] px-6 sm:px-10 lg:px-[44px] pt-8 sm:pt-10 lg:pt-[clamp(28px,4svh,40px)] pb-8 lg:pb-[clamp(24px,3.8svh,40px)]">
          {/* Pink top accent line */}
          <div
            aria-hidden="true"
            className="w-full h-[3px] rounded-full bg-gradient-to-r from-[#F5587F] via-[#F76B8E] to-[#F5587F]"
          />

          {/* Main footer row */}
          <div className="mt-10 lg:mt-[48px] flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 lg:gap-12">
            {/* White stacked Maiya logo */}
            <a
              href="/"
              className="inline-block w-[142px] sm:w-[158px] lg:w-[172px] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5587F] rounded-lg"
              aria-label="Maiya home"
            >
              <img
                src="/assets/aistudio/Maiya___original_header_logo_f9d86d1c.png"
                alt="Maiya"
                className="w-full h-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </a>

            {/* Link columns */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 sm:gap-x-14 lg:gap-x-[96px] xl:gap-x-[132px] gap-y-8">
              <div>
                <h3 className="text-[13px] lg:text-[14px] font-medium uppercase tracking-[0.08em] text-[#D7D4E6]">
                  Explore
                </h3>
                <ul className="mt-5 space-y-4 text-[15.5px] lg:text-[16px] text-white">
                  <li>
                    <a href="#features" className="hover:text-[#F5587F] transition-colors">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="hover:text-[#F5587F] transition-colors">
                      Our purpose
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenPartner}
                      className="hover:text-[#F5587F] transition-colors cursor-pointer text-left"
                    >
                      Partner pairing
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenFaqs}
                      className="hover:text-[#F5587F] transition-colors cursor-pointer text-left"
                    >
                      FAQs
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[13px] lg:text-[14px] font-medium uppercase tracking-[0.08em] text-[#D7D4E6]">
                  Legal
                </h3>
                <ul className="mt-5 space-y-4 text-[15.5px] lg:text-[16px] text-white">
                  <li>
                    <a href="/privacy-policy" className="hover:text-[#F5587F] transition-colors">Privacy Policy</a>
                  </li>
                  <li>
                    <a href="/terms-of-use" className="hover:text-[#F5587F] transition-colors">Terms of Use</a>
                  </li>
                  <li>
                    <a href="/cookie-policy" className="hover:text-[#F5587F] transition-colors">Cookie Policy</a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h3 className="text-[13px] lg:text-[14px] font-medium uppercase tracking-[0.08em] text-[#D7D4E6]">
                  Support
                </h3>
                <ul className="mt-5 space-y-4 text-[15.5px] lg:text-[16px] text-white">
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenLegal('support')}
                      className="hover:text-[#F5587F] transition-colors cursor-pointer text-left"
                    >
                      Contact &amp; support
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={scrollToTop}
                      className="inline-flex items-center gap-1.5 hover:text-[#F5587F] transition-colors cursor-pointer group"
                    >
                      <span>Back to top</span>
                      <ArrowUp className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom divider & meta */}
          <div className="mt-12 lg:mt-[66px] pt-[22px] border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-[13.5px] lg:text-[14px] text-[#C8C5D6]">
            <p>&copy; 2026 Maiya</p>
            <p>Maiya supports wellbeing and does not replace medical advice.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
