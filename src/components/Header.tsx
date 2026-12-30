import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

import type { SplashPhase } from './OpeningSplash';

interface HeaderProps {
  onDownload: () => void;
  onOpenFaqs: () => void;
  introPhase?: SplashPhase;
}

const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Features', href: '/#features' },
  { label: 'Partner', href: '/#partner' },
  { label: 'FAQs', href: '#faqs' },
];

export function Header({ onDownload, onOpenFaqs, introPhase = 'done' }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href === '#faqs') {
      e.preventDefault();
      setMenuOpen(false);
      onOpenFaqs();
      return;
    }
    setMenuOpen(false);
  };

  const logoVisible = introPhase === 'done';
  // Navbar fades in 1.4-2.2s (0.5s after curtain slide begins at 0.9s), using cubic-bezier(0.22, 1, 0.36, 1)
  const navRevealStyle: React.CSSProperties =
    introPhase === 'done'
      ? { opacity: 1, transition: 'opacity 300ms cubic-bezier(0.22, 1, 0.36, 1)' }
      : introPhase === 'fast-exit'
        ? { opacity: 1, transition: 'opacity 240ms cubic-bezier(0.22, 1, 0.36, 1)' }
        : introPhase === 'sliding'
          ? { opacity: 1, transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1) 500ms' }
          : { opacity: 0, transition: 'none' };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(46,34,64,0.06)]'
          : 'bg-white'
      }`}
    >
      <div className="page-container h-[74px] lg:h-[94px] flex items-center justify-between gap-8">
        <a
          id="navbar-brand-logo"
          href="/"
          className="inline-flex items-center gap-[14px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3666EE] rounded-lg"
          style={{ opacity: logoVisible ? 1 : 0 }}
          aria-label="Maiya home"
        >
          <img
            src="/assets/extracted/maiya-icon.png"
            alt="Maiya logo mark"
            className="w-[42px] h-[42px] lg:w-[49px] lg:h-[49px] rounded-[11px] object-cover shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif text-[25px] lg:text-[28px] leading-none tracking-[-0.01em] text-[#2E2240]">
            Maiya
          </span>
        </a>

        <div
          className="hidden lg:flex items-center gap-7 xl:gap-[44px] shrink-0"
          style={navRevealStyle}
        >
          <nav className="flex items-center gap-7 xl:gap-[44px]" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(link.href, e)}
                className="text-[16px] font-medium text-[#1D1924] hover:text-[#F4587F] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onDownload}
            className="inline-flex items-center gap-[10px] h-[52px] px-[26px] rounded-full bg-[#3666EE] hover:bg-[#2C58D6] text-white text-[16px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_20px_rgba(54,102,238,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3666EE]"
          >
            <span>Download App</span>
            <Download className="w-[18px] h-[18px]" strokeWidth={2} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#2E2240] hover:bg-[#F5F4FD] transition-colors cursor-pointer"
          style={navRevealStyle}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-[#F0EDF6] bg-white shadow-[0_12px_30px_rgba(46,34,64,0.08)]">
          <div className="page-container pt-4 pb-6">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(link.href, e)}
                className="py-3 text-[16px] font-medium text-[#2E2240] hover:text-[#F4587F] transition-colors border-b border-[#F5F3F9] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onDownload();
            }}
            className="mt-4 w-full inline-flex items-center justify-center gap-2.5 h-[48px] px-6 rounded-full bg-[#3666EE] text-white text-[16px] font-medium cursor-pointer"
          >
            <span>Download App</span>
            <Download className="w-[18px] h-[18px]" strokeWidth={2} />
          </button>
          </div>
        </div>
      )}
    </header>
  );
}
