interface StoreBadgesProps {
  size?: 'sm' | 'lg';
  onSelect: (store: 'Google Play' | 'App Store') => void;
}

export function StoreBadges({ size = 'sm', onSelect }: StoreBadgesProps) {
  const isLg = size === 'lg';
  const badgeClasses = isLg
    ? 'h-[48px] px-[18px] rounded-[8px] gap-[11px] min-w-[162px]'
    : 'h-[40px] px-[13px] rounded-[7px] gap-[8px] min-w-[134px]';

  return (
    <div className={`flex flex-wrap items-center ${isLg ? 'gap-[14px]' : 'gap-[10px]'}`}>
      <button
        type="button"
        onClick={() => onSelect('Google Play')}
        className={`inline-flex items-center bg-[#070709] text-white cursor-pointer transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3666EE] ${badgeClasses}`}
        aria-label="Get it on Google Play"
      >
        <svg
          width={isLg ? 24 : 20}
          height={isLg ? 26 : 22}
          viewBox="0 0 24 26"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M1.2 1.1C0.8 1.5 0.6 2.1 0.6 2.9V23.1C0.6 23.9 0.8 24.5 1.2 24.9L1.3 25L12.8 13.5V13.2V12.9L1.3 1.4L1.2 1.1Z" fill="#32BBFF" />
          <path d="M16.6 17.3L12.8 13.5V13.2V12.9L16.6 9.1L16.7 9.2L21.2 11.7C22.5 12.4 22.5 13.6 21.2 14.3L16.7 16.9L16.6 17.3Z" fill="#FFCE00" />
          <path d="M16.7 16.9L12.8 13.2L1.2 24.9C1.6 25.4 2.4 25.4 3.2 24.9L16.7 16.9Z" fill="#F04336" />
          <path d="M16.7 9.2L3.2 1.1C2.4 0.6 1.6 0.6 1.2 1.1L12.8 12.8L16.7 9.2Z" fill="#32D74B" />
        </svg>
        <span className="flex flex-col items-start text-left leading-none">
          <span className={`${isLg ? 'text-[9.5px]' : 'text-[8px]'} uppercase tracking-[0.04em] text-white/85 font-normal`}>
            Get it on
          </span>
          <span className={`${isLg ? 'text-[17px]' : 'text-[14px]'} font-medium tracking-[-0.01em] mt-[2px] whitespace-nowrap`}>
            Google Play
          </span>
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSelect('App Store')}
        className={`inline-flex items-center bg-[#070709] text-white cursor-pointer transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3666EE] ${badgeClasses}`}
        aria-label="Download on the App Store"
      >
        <svg
          width={isLg ? 22 : 18}
          height={isLg ? 26 : 22}
          viewBox="0 0 24 28"
          fill="currentColor"
          aria-hidden="true"
          className="shrink-0 -mt-[1px]"
        >
          <path d="M19.6 14.8c0-3.2 2.6-4.7 2.7-4.8-1.5-2.2-3.8-2.5-4.6-2.5-2-.2-3.8 1.2-4.8 1.2-1 0-2.6-1.1-4.2-1.1-2.2 0-4.1 1.3-5.2 3.2-2.2 3.9-.6 9.6 1.6 12.8 1.1 1.5 2.3 3.3 4 3.2 1.6-.1 2.2-1 4.2-1 1.9 0 2.5 1 4.2 1 1.7 0 2.8-1.5 3.9-3.1 1.2-1.8 1.7-3.5 1.8-3.6-.1 0-3.6-1.4-3.6-5.3zM16.4 5.5c.9-1.1 1.5-2.6 1.3-4.1-1.3.1-2.9.9-3.8 2-.8.9-1.6 2.5-1.4 3.9 1.5.1 3-.7 3.9-1.8z" />
        </svg>
        <span className="flex flex-col items-start text-left leading-none">
          <span className={`${isLg ? 'text-[9.5px]' : 'text-[8px]'} tracking-[0.02em] text-white/85 font-normal`}>
            Download on the
          </span>
          <span className={`${isLg ? 'text-[17px]' : 'text-[14px]'} font-semibold tracking-[-0.015em] mt-[2px] whitespace-nowrap`}>
            App Store
          </span>
        </span>
      </button>
    </div>
  );
}
