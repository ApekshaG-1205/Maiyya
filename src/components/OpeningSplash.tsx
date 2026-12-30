import { useLayoutEffect, useRef, useState } from 'react';

export type SplashPhase = 'preload' | 'logo-in' | 'sliding' | 'fast-exit' | 'done';

interface OpeningSplashProps {
  phase: Exclude<SplashPhase, 'done'>;
}

interface LogoMetrics {
  startX: number;
  startY: number;
  startScale: number;
  endX: number;
  endY: number;
}

/**
 * Full-screen #E7447C curtain + single compositor-only flying logo.
 * Shows the exact boxless stacked Maiya splash logo (no square box or border)
 * at center, then glides along the identical curtain/logo timeline straight
 * onto #navbar-brand-logo with an opacity-only crossfade and no jump/duplicate.
 */
export function OpeningSplash({ phase }: OpeningSplashProps) {
  const logoRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<LogoMetrics | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const target = document.getElementById('navbar-brand-logo');
      const flying = logoRef.current;
      if (!target || !flying) return;

      const tRect = target.getBoundingClientRect();
      const w = flying.offsetWidth;
      const h = flying.offsetHeight;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const startScale = vw < 640 ? 1.42 : 1.68;

      setMetrics({
        startX: vw / 2 - (w * startScale) / 2,
        startY: vh / 2 - (h * startScale) / 2,
        startScale,
        endX: tRect.left,
        endY: tRect.top,
      });
    };

    measure();
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }
    return () => window.removeEventListener('resize', measure);
  }, []);

  const isPreload = phase === 'preload';
  const isLogoIn = phase === 'logo-in';
  const isSliding = phase === 'sliding';
  const isFastExit = phase === 'fast-exit';
  const isLeaving = isSliding || isFastExit;

  // Logo scales from 0.92 -> 1 (of its splash scale) at center during 0.1-0.6s,
  // then glides straight to #navbar-brand-logo at exact scale(1) during 0.9-1.9s.
  const logoTransform = !metrics
    ? `translate3d(50vw, 50vh, 0) translate(-50%, -50%) scale(${isLogoIn ? 1.68 : 1.68 * 0.92})`
    : isLeaving
      ? `translate3d(${metrics.endX}px, ${metrics.endY}px, 0) scale(1)`
      : `translate3d(${metrics.startX}px, ${metrics.startY}px, 0) scale(${
          isLogoIn ? metrics.startScale : metrics.startScale * 0.92
        })`;

  const logoTransition = isFastExit
    ? 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms cubic-bezier(0.22, 1, 0.36, 1)'
    : isSliding
      ? 'transform 1000ms cubic-bezier(0.76, 0, 0.24, 1)'
      : isLogoIn
        ? 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1) 100ms, opacity 500ms cubic-bezier(0.22, 1, 0.36, 1) 100ms'
        : 'none';

  const curtainTransition = isFastExit
    ? 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)'
    : isSliding
      ? 'transform 1000ms cubic-bezier(0.76, 0, 0.24, 1)'
      : 'none';

  const crossfadeTransition = isFastExit
    ? 'opacity 220ms cubic-bezier(0.22, 1, 0.36, 1)'
    : isSliding
      ? 'opacity 700ms cubic-bezier(0.76, 0, 0.24, 1) 180ms'
      : 'none';

  return (
    <>
      {/* Full-screen pink curtain covering the entire viewport including the navbar */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[100] bg-[#E7447C] pointer-events-auto"
        style={{
          transform: isLeaving ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
          transition: curtainTransition,
          willChange: 'transform',
        }}
      />

      {/* Same single logo element stays above the curtain, never clips or fades during glide */}
      <div
        ref={logoRef}
        aria-hidden="true"
        className="fixed left-0 top-0 z-[110] inline-flex items-center gap-[14px] whitespace-nowrap pointer-events-none select-none"
        style={{
          transformOrigin: 'left top',
          transform: logoTransform,
          opacity: isPreload ? 0 : 1,
          transition: logoTransition,
          willChange: 'transform, opacity',
        }}
      >
        {/* Exact destination navbar logo layer (crossfades in as it lands on #navbar-brand-logo) */}
        <div
          className="inline-flex items-center gap-[14px]"
          style={{
            opacity: isLeaving ? 1 : 0,
            transition: crossfadeTransition,
            willChange: 'opacity',
          }}
        >
          <img
            src="/assets/extracted/maiya-icon.png"
            alt=""
            className="w-[42px] h-[42px] lg:w-[49px] lg:h-[49px] rounded-[11px] object-cover shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif text-[25px] lg:text-[28px] leading-none tracking-[-0.01em] text-[#2E2240]">
            Maiya
          </span>
        </div>

        {/* Exact boxless stacked splash logo (no square box, no border), centered on the flying anchor */}
        <img
          src="/assets/extracted/maiya-splash-logo.png"
          alt=""
          className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78px] lg:w-[82px] h-auto max-w-none"
          style={{
            opacity: isLeaving ? 0 : 1,
            transition: crossfadeTransition,
            willChange: 'opacity',
          }}
          referrerPolicy="no-referrer"
        />
      </div>
    </>
  );
}
