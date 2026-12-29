import { useRef, useState, useCallback, useEffect, useLayoutEffect, useMemo } from 'react';
import { useReveal } from '../hooks/useReveal';

type ReviewStore = 'Google Play Store' | 'App Store';

export interface ReviewItem {
  id: string;
  name: string;
  timeAgo: string;
  rating: number;
  quote: string;
  store: ReviewStore;
  avatar: string;
  waveTone: 'pink' | 'lilac';
}

export const REVIEWS_SUMMARY = {
  rating: '4.8',
  caption: 'average rating from 100K+ reviews',
};

export const USER_REVIEWS: ReviewItem[] = [
  {
    id: 'priya-sharma',
    name: 'Priya Sharma',
    timeAgo: '2 days ago',
    rating: 5,
    quote:
      'Maiya has been my go-to app throughout my pregnancy. From tracking to tips, it really feels like a caring companion.',
    store: 'Google Play Store',
    avatar: '/assets/extracted/review-avatar-1.png',
    waveTone: 'pink',
  },
  {
    id: 'neha-mehta',
    name: 'Neha Mehta',
    timeAgo: '1 week ago',
    rating: 5,
    quote:
      'Simple, beautiful and so helpful! I feel more confident and supported at every stage of my motherhood journey.',
    store: 'App Store',
    avatar: '/assets/extracted/review-avatar-2.png',
    waveTone: 'lilac',
  },
  {
    id: 'sneha-patel',
    name: 'Sneha Patel',
    timeAgo: '1 week ago',
    rating: 5,
    quote:
      'Love how it keeps me and my partner on the same page. Maiya is truly a must-have for every expecting mom!',
    store: 'Google Play Store',
    avatar: '/assets/extracted/review-avatar-3.png',
    waveTone: 'pink',
  },
];

// React Bits LogoLoop motion engine constants
const SMOOTH_TAU = 0.25;
const GLIDE_TAU = 0.8;
const DRAG_THRESHOLD = 6;
const MAX_FLING = 3200;
const INTRO_TIME = 0.7;
const INTRO_STAGGER = 0.45;
const LOOP_SPEED = 46; // gentle readable pace (px/s)
const LOOP_GAP = 28;
const FADE_OUT_WIDTH = 0.08;

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const smootherstep = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

const buildFadeMask = (size: number) => {
  const span = clamp(size, 0, 0.5) * 100;
  if (span <= 0) return undefined;
  const stops: string[] = [];
  for (let i = 0; i <= 12; i++) {
    stops.push(`rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${((span * i) / 12).toFixed(3)}%`);
  }
  for (let i = 12; i >= 0; i--) {
    stops.push(`rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${(100 - (span * i) / 12).toFixed(3)}%`);
  }
  return `linear-gradient(to right, ${stops.join(', ')})`;
};

function GoldStar({ filled = true }: { filled?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] shrink-0"
      fill={filled ? '#FFBF4C' : '#EFEAF4'}
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.262 3.886a1 1 0 00.95.69h4.086c.969 0 1.371 1.24.588 1.81l-3.306 2.402a1 1 0 00-.364 1.118l1.263 3.886c.3.922-.755 1.688-1.539 1.118l-3.306-2.402a1 1 0 00-1.175 0l-3.306 2.402c-.784.57-1.838-.196-1.539-1.118l1.262-3.886a1 1 0 00-.363-1.118L2.163 9.313c-.783-.57-.38-1.81.588-1.81h4.086a1 1 0 00.951-.69l1.261-3.886z" />
    </svg>
  );
}

function StoreMiniIcon({ store }: { store: ReviewStore }) {
  if (store === 'App Store') {
    return (
      <svg aria-hidden="true" viewBox="0 0 20 22" className="w-[15px] h-[17px] shrink-0" fill="#1D2246">
        <path d="M16.18 11.7c-.02-2.25 1.84-3.34 1.92-3.39-1.05-1.53-2.68-1.74-3.26-1.76-1.39-.14-2.71.82-3.41.82-.71 0-1.79-.8-2.95-.78-1.52.02-2.92.88-3.7 2.24-1.58 2.74-.4 6.8 1.14 9.02.75 1.09 1.65 2.31 2.83 2.27 1.14-.05 1.56-.73 2.94-.73 1.37 0 1.76.73 2.96.71 1.22-.02 2-1.11 2.74-2.2.86-1.26 1.22-2.48 1.24-2.55-.03-.01-2.43-.93-2.45-3.65zM13.94 4.95c.63-.76 1.05-1.82.93-2.88-.9.04-1.99.6-2.64 1.36-.58.67-1.08 1.75-.95 2.78 1 .08 2.03-.51 2.66-1.26z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 20 22" className="w-[16px] h-[17px] shrink-0">
      <path d="M1.45 1.15C1.17 1.44 1 1.9 1 2.5v17c0 .6.17 1.06.45 1.35l.08.08 9.52-9.52v-.22L1.53 1.07l-.08.08z" fill="#32BBFF" />
      <path d="M14.23 14.59l-3.18-3.18v-.22l3.18-3.18.07.04 3.76 2.14c1.07.61 1.07 1.61 0 2.22l-3.76 2.14-.07.04z" fill="#FFCE00" />
      <path d="M14.3 14.55l-3.25-3.25L1.45 20.9c.35.37.94.42 1.6.05l11.25-6.4z" fill="#F04A67" />
      <path d="M14.3 8.05L3.05 1.65C2.39 1.28 1.8 1.33 1.45 1.7l9.6 9.6 3.25-3.25z" fill="#3ED598" />
    </svg>
  );
}

function ReviewCardContent({ review, extraClass = '' }: { review: ReviewItem; extraClass?: string }) {
  return (
    <article
      className={`relative flex flex-col justify-between bg-white rounded-[22px] lg:rounded-[24px] p-6 sm:p-7 lg:p-[clamp(20px,2.8svh,28px)] border border-[#F3EFF8] shadow-[0_14px_38px_rgba(46,34,64,0.06)] overflow-hidden transition-shadow duration-300 ${extraClass}`}
    >
      {/* Soft wave shape in bottom-right corner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 120"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none select-none absolute bottom-0 right-0 w-[165px] h-[112px]"
      >
        <path
          d="M0 120 C42 120, 56 88, 92 78 C128 68, 152 46, 180 10 L180 120 Z"
          fill={review.waveTone === 'lilac' ? '#F0DFFA' : '#FCE0EA'}
        />
      </svg>

      <div className="relative z-10">
        {/* Header: avatar + name/time + 5 gold stars */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src={review.avatar}
              alt={review.name}
              draggable={false}
              className="w-[50px] h-[50px] lg:w-[54px] lg:h-[54px] rounded-full object-cover shrink-0 bg-[#F5F4FD]"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <h3 className="text-[16.5px] lg:text-[17px] font-semibold leading-[1.25] text-[#262E57] truncate">
                {review.name}
              </h3>
              <p className="mt-0.5 text-[13.5px] lg:text-[14px] text-[#7D768D]">
                {review.timeAgo}
              </p>
            </div>
          </div>

          <div
            className="flex items-center gap-0.5 sm:gap-1 shrink-0"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <GoldStar key={starIdx} filled={starIdx < review.rating} />
            ))}
          </div>
        </div>

        {/* Quote */}
        <p className="mt-5 lg:mt-[clamp(14px,2.4svh,24px)] text-[15px] sm:text-[15.5px] lg:text-[clamp(15px,min(1.2vw,2.2svh),16.5px)] leading-[1.52] text-[#2A2444]">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      {/* Store attribution */}
      <div className="relative z-10 mt-6 lg:mt-[clamp(16px,2.6svh,28px)] flex items-center gap-2 text-[14px] font-medium text-[#5A47D6]">
        <StoreMiniIcon store={review.store} />
        <span>{review.store}</span>
      </div>
    </article>
  );
}

interface LoopController {
  seekToIndex: (index: number) => void;
}

export function ReviewsSection() {
  const { ref, visible } = useReveal<HTMLElement>(0.15);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const loopCtrlRef = useRef<LoopController | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [copiesLayout, setCopiesLayout] = useState({ copies: 3, primary: 1 });
  const [reducedMotion, setReducedMotion] = useState(false);

  const maskImage = useMemo(() => buildFadeMask(FADE_OUT_WIDTH), []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  // React Bits LogoLoop seamless marquee engine adapted for the three live review cards
  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track || reducedMotion) return;

    const st = {
      offset: 0,
      velocity: 0,
      period: 0,
      length: 0,
      lead: 0,
      items: [] as { el: HTMLElement; copy: number; index: number; center: number; size: number }[],
      snaps: [] as number[],
      hovered: false,
      focused: false,
      drag: null as null | {
        id: number;
        x: number;
        y: number;
        active: boolean;
        samples: [number, number][];
        anchor: number;
        offset: number;
      },
      glide: false,
      suppressUntil: 0,
      pressedAt: -1e9,
      seek: null as null | { from: number; delta: number; t: number; dur: number },
      visible: typeof IntersectionObserver === 'undefined',
      introStart: -1,
      introDone: false,
      raf: 0,
      last: 0,
      destroyed: false,
      lastActiveIndex: 0,
      layoutCopies: copiesLayout.copies,
      layoutPrimary: copiesLayout.primary,
    };

    const collect = () => {
      const collected: typeof st.items = [];
      Array.from(track.children).forEach((list, copy) => {
        Array.from(list.children).forEach((el, index) => {
          collected.push({
            el: el as HTMLElement,
            copy,
            index,
            center: 0,
            size: 0,
          });
        });
      });
      st.items = collected;
    };

    const clearItemIntro = () => {
      for (const it of st.items) {
        it.el.style.opacity = '';
        it.el.style.transform = '';
      }
    };

    const measure = () => {
      const lists = track.children;
      if (!lists.length || !st.items.length) {
        st.period = 0;
        return;
      }

      track.style.transform = 'none';
      const rootRect = root.getBoundingClientRect();
      const trackRect = track.getBoundingClientRect();
      const origin = trackRect.left;
      const k = root.offsetWidth ? rootRect.width / root.offsetWidth || 1 : 1;

      for (const it of st.items) {
        const r = it.el.getBoundingClientRect();
        it.center = (r.left + r.width / 2 - origin) / k;
        it.size = r.width / k;
      }

      const a = lists[0].getBoundingClientRect();
      const b = lists[1] ? lists[1].getBoundingClientRect() : null;
      st.period = (b ? b.left - a.left : a.width) / k;
      st.length = root.clientWidth;

      const firstList = st.items.filter((it) => it.copy === 0);
      st.snaps = firstList.map((it) => it.center);

      if (st.period <= 0) return;

      const neededCopies = Math.max(3, Math.ceil((st.length * 2.2) / st.period) + 2);
      const primary = Math.floor(neededCopies / 2);
      st.lead = primary * st.period;

      if (neededCopies !== st.layoutCopies || primary !== st.layoutPrimary) {
        st.layoutCopies = neededCopies;
        st.layoutPrimary = primary;
        setCopiesLayout({ copies: neededCopies, primary });
      }
    };

    const render = (now: number) => {
      if (st.period <= 0) return;
      const half = st.length / 2;
      const T = -st.offset - st.lead;
      track.style.transform = `translate3d(${T.toFixed(2)}px, 0px, 0px)`;

      const introRunning = st.introStart >= 0;
      const elapsed = introRunning ? (now - st.introStart) / 1000 : 0;

      let bestIdx = 0;
      let bestDist = Infinity;

      for (const it of st.items) {
        const u = T + it.center - half;
        const dist = Math.abs(u);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = it.index;
        }
        if (introRunning) {
          const pos = clamp((u + half) / Math.max(1, st.length), 0, 1);
          const e = easeOut(clamp((elapsed - pos * INTRO_STAGGER) / INTRO_TIME, 0, 1));
          it.el.style.opacity = e.toFixed(3);
          it.el.style.transform = `translate3d(0px, ${((1 - e) * 16).toFixed(2)}px, 0px)`;
        }
      }

      if (bestIdx !== st.lastActiveIndex) {
        st.lastActiveIndex = bestIdx;
        setActiveIndex(bestIdx);
      }
    };

    const frame = (now: number) => {
      st.raf = 0;
      if (st.destroyed || st.period <= 0) return;

      const dt = st.last ? clamp((now - st.last) / 1000, 0, 0.1) : 0;
      st.last = now;
      const P = st.period;
      let busy = false;

      if (st.introStart === -1 && !st.introDone && st.visible) {
        st.introStart = now;
        root.removeAttribute('data-intro');
      }

      if (st.introStart >= 0) {
        if ((now - st.introStart) / 1000 >= INTRO_TIME + INTRO_STAGGER) {
          st.introStart = -2;
          st.introDone = true;
          clearItemIntro();
        } else {
          busy = true;
        }
      }

      const paused = st.hovered || st.focused;
      const target = paused ? 0 : LOOP_SPEED;

      if (st.drag?.active) {
        busy = true;
      } else if (st.seek) {
        st.seek.t = Math.min(1, st.seek.t + dt / st.seek.dur);
        st.offset = st.seek.from + st.seek.delta * easeInOut(st.seek.t);
        st.velocity = 0;
        if (st.seek.t >= 1) st.seek = null;
        busy = true;
      } else {
        const tau = st.glide ? GLIDE_TAU : SMOOTH_TAU;
        st.velocity += (target - st.velocity) * (1 - Math.exp(-dt / tau));
        if (st.glide && Math.abs(st.velocity - target) < 2) st.glide = false;
        if (Math.abs(st.velocity - target) < 0.01) st.velocity = target;
        st.offset += st.velocity * dt;
        if (st.velocity !== 0 || target !== 0) busy = true;
      }

      if (!st.focused && !st.seek && !st.drag?.active) {
        const wrapped = ((st.offset % P) + P) % P;
        st.offset = wrapped;
      }

      render(now);

      if (busy && st.visible && !st.destroyed) {
        st.raf = requestAnimationFrame(frame);
      }
    };

    const wake = () => {
      if (st.raf || st.destroyed || !st.visible) return;
      st.last = 0;
      st.raf = requestAnimationFrame(frame);
    };

    const seekToIndex = (index: number) => {
      if (st.period <= 0 || !st.snaps[index]) return;
      const P = st.period;
      const base = st.length / 2 + st.lead;
      const targetRaw = st.snaps[index] - base;
      const nearest = targetRaw + P * Math.round((st.offset - targetRaw) / P);
      const delta = nearest - st.offset;
      st.seek = {
        from: st.offset,
        delta,
        t: 0,
        dur: clamp(0.45 + Math.abs(delta) / 1400, 0.45, 0.85),
      };
      st.glide = false;
      wake();
    };

    loopCtrlRef.current = { seekToIndex };

    const localX = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      return e.clientX - r.left;
    };

    const onEnter = () => {
      st.hovered = true;
      wake();
    };
    const onLeave = () => {
      st.hovered = false;
      wake();
    };
    const onDown = (e: PointerEvent) => {
      st.pressedAt = performance.now();
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      st.drag = {
        id: e.pointerId,
        x: localX(e),
        y: e.clientY,
        active: false,
        samples: [],
        anchor: 0,
        offset: 0,
      };
    };
    const onMove = (e: PointerEvent) => {
      const d = st.drag;
      if (!d || e.pointerId !== d.id) return;
      const along = localX(e) - d.x;
      const across = e.clientY - d.y;
      if (!d.active) {
        if (Math.abs(along) < DRAG_THRESHOLD) return;
        if (Math.abs(across) > Math.abs(along)) {
          st.drag = null;
          return;
        }
        d.active = true;
        d.anchor = along;
        d.offset = st.offset;
        st.seek = null;
        st.glide = false;
        st.velocity = 0;
        try {
          root.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
        root.setAttribute('data-dragging', '');
      }
      const next = d.offset - (along - d.anchor);
      const P = st.period || 1;
      st.offset = ((next % P) + P) % P;
      d.offset += st.offset - next;
      const now = performance.now();
      d.samples.push([now, along]);
      while (d.samples.length > 2 && now - d.samples[0][0] > 100) d.samples.shift();
      wake();
    };
    const endDrag = (e: PointerEvent, cancelled: boolean) => {
      const d = st.drag;
      if (!d || e.pointerId !== d.id) return;
      st.drag = null;
      if (!d.active) return;
      root.removeAttribute('data-dragging');
      try {
        root.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      const now = performance.now();
      st.suppressUntil = now + 350;
      let v = 0;
      const s = d.samples;
      if (!cancelled && s.length > 1) {
        const [t0, a0] = s[0];
        const [t1, a1] = s[s.length - 1];
        if (t1 > t0 && now - t1 < 80) {
          v = clamp((-(a1 - a0) / (t1 - t0)) * 1000, -MAX_FLING, MAX_FLING);
        }
      }
      st.velocity = v;
      st.glide = Math.abs(v) > 30;
      wake();
    };
    const onUp = (e: PointerEvent) => endDrag(e, false);
    const onCancel = (e: PointerEvent) => endDrag(e, true);
    const onClick = (e: MouseEvent) => {
      if (performance.now() < st.suppressUntil) {
        e.preventDefault();
        e.stopPropagation();
        st.suppressUntil = 0;
      }
    };
    const onDragStart = (e: DragEvent) => e.preventDefault();
    const onFocusIn = () => {
      if (performance.now() - st.pressedAt < 800) return;
      st.focused = true;
      wake();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (root.contains(e.relatedTarget as Node | null)) return;
      st.focused = false;
      wake();
    };

    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onCancel);
    root.addEventListener('lostpointercapture', onCancel);
    root.addEventListener('click', onClick, true);
    root.addEventListener('dragstart', onDragStart);
    root.addEventListener('focusin', onFocusIn);
    root.addEventListener('focusout', onFocusOut);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        measure();
        if (st.period > 0) render(performance.now());
        wake();
      });
      resizeObserver.observe(root);
    }

    let intersection: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersection = new IntersectionObserver(
        (entries) => {
          st.visible = entries[entries.length - 1].isIntersecting;
          if (st.visible) wake();
        },
        { threshold: 0.08 }
      );
      intersection.observe(root);
    }

    const onVisibility = () => {
      if (!document.hidden) wake();
    };
    document.addEventListener('visibilitychange', onVisibility);

    collect();
    measure();
    if (st.period > 0) {
      render(performance.now());
      wake();
    }

    return () => {
      st.destroyed = true;
      loopCtrlRef.current = null;
      if (st.raf) cancelAnimationFrame(st.raf);
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onCancel);
      root.removeEventListener('lostpointercapture', onCancel);
      root.removeEventListener('click', onClick, true);
      root.removeEventListener('dragstart', onDragStart);
      root.removeEventListener('focusin', onFocusIn);
      root.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('visibilitychange', onVisibility);
      resizeObserver?.disconnect();
      intersection?.disconnect();
    };
  }, [reducedMotion, copiesLayout.copies, copiesLayout.primary]);

  const handleDotClick = useCallback((index: number) => {
    setActiveIndex(index);
    loopCtrlRef.current?.seekToIndex(index);
  }, []);

  return (
    <section
      id="reviews"
      ref={ref}
      className="section-screen relative w-full bg-white pt-16 sm:pt-20 pb-12 sm:pb-16 lg:py-[clamp(20px,4svh,56px)] overflow-x-clip"
    >
      <div className="page-container relative">
        {/* Heading + purple accent strokes + rating pill */}
        <div className={`relative flex flex-col items-center text-center reveal-up ${visible ? 'is-visible' : ''}`}>
          <div className="relative inline-block">
            <h2 className="font-serif text-[32px] sm:text-[44px] lg:text-[clamp(36px,min(3.8vw,6.2svh),56px)] font-normal leading-[1.15] tracking-[-0.015em] text-[#262E57]">
              What users love about{' '}
              <span className="italic text-[#F4587F]">Maiya</span>
            </h2>

            {/* Three short purple accent strokes to the upper right of the heading */}
            <svg
              aria-hidden="true"
              viewBox="0 0 68 62"
              fill="none"
              className="hidden md:block pointer-events-none select-none absolute -right-[74px] lg:-right-[112px] top-[12px] lg:top-[22px] w-[46px] lg:w-[62px] h-auto"
            >
              <path d="M14 26 L18 6" stroke="#A874EE" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M32 34 L48 16" stroke="#A16AEB" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M38 50 L60 44" stroke="#C59AF7" strokeWidth="5.5" strokeLinecap="round" />
            </svg>
          </div>

          {/* Pink rating pill */}
          <div className="mt-6 lg:mt-[clamp(14px,2.5svh,28px)] inline-flex items-center gap-2.5 sm:gap-3 rounded-full bg-[#F5587F] px-5 sm:px-7 py-2.5 sm:py-3 lg:py-[clamp(8px,1.4svh,12px)] text-white shadow-[0_8px_24px_rgba(245,88,127,0.22)]">
            <span className="inline-flex items-center gap-1 text-[16px] sm:text-[18px] font-semibold tabular-nums leading-none">
              <span>{REVIEWS_SUMMARY.rating}</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" className="w-[15px] h-[15px] fill-white -mt-[1px]">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.262 3.886a1 1 0 00.95.69h4.086c.969 0 1.371 1.24.588 1.81l-3.306 2.402a1 1 0 00-.364 1.118l1.263 3.886c.3.922-.755 1.688-1.539 1.118l-3.306-2.402a1 1 0 00-1.175 0l-3.306 2.402c-.784.57-1.838-.196-1.539-1.118l1.262-3.886a1 1 0 00-.363-1.118L2.163 9.313c-.783-.57-.38-1.81.588-1.81h4.086a1 1 0 00.951-.69l1.261-3.886z" />
              </svg>
            </span>
            <span aria-hidden="true" className="h-[18px] w-[1px] bg-white/75" />
            <span className="text-[14px] sm:text-[16px] font-medium leading-none">
              {REVIEWS_SUMMARY.caption}
            </span>
          </div>
        </div>

        {/* LogoLoop continuous draggable review marquee */}
        {!reducedMotion ? (
          <div
            ref={rootRef}
            className="logoloop logoloop--scale-hover w-full mt-6 sm:mt-8 lg:mt-[clamp(14px,3svh,34px)]"
            style={{
              ['--logoloop-gap' as string]: `${LOOP_GAP}px`,
              WebkitMaskImage: maskImage,
              maskImage,
            }}
            role="region"
            aria-label="User reviews"
            data-intro=""
            data-draggable=""
          >
            <div ref={trackRef} className="logoloop__track">
              {Array.from({ length: copiesLayout.copies }, (_, copyIndex) => {
                const isPrimary = copyIndex === copiesLayout.primary;
                return (
                  <ul
                    key={copyIndex}
                    className="logoloop__list"
                    role="list"
                    aria-hidden={isPrimary ? undefined : true}
                  >
                    {USER_REVIEWS.map((review) => (
                      <li
                        key={`${copyIndex}-${review.id}`}
                        className="logoloop__item w-[min(84vw,340px)] sm:w-[360px] lg:w-[clamp(358px,29.5vw,412px)]"
                        role="listitem"
                      >
                        <div className="logoloop__content">
                          <ReviewCardContent
                            review={review}
                            extraClass="h-full min-h-[246px] lg:min-h-[clamp(224px,32svh,272px)]"
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-10 sm:mt-12 lg:mt-[clamp(24px,4.5svh,48px)] grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
            {USER_REVIEWS.map((review) => (
              <ReviewCardContent key={review.id} review={review} extraClass="min-h-[248px]" />
            ))}
          </div>
        )}

        {/* Carousel dots synced live with the centered review card */}
        <div
          className="mt-4 lg:mt-[clamp(10px,2svh,24px)] flex items-center justify-center gap-3"
          role="tablist"
          aria-label="Review slides"
        >
          {USER_REVIEWS.map((review, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={review.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Center review from ${review.name}`}
                onClick={() => handleDotClick(index)}
                className={`w-[12px] h-[12px] rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F377B9] ${
                  isActive ? 'bg-[#F377B9]' : 'bg-[#E7C9F6] hover:bg-[#DCB4F2]'
                }`}
              />
            );
          })}
        </div>

        {/* Pink curved line with heart in bottom-right corner */}
        <div className="mt-2 -mb-12 sm:-mb-16 lg:-mb-[clamp(20px,4svh,56px)] flex justify-end pointer-events-none select-none" aria-hidden="true">
          <svg
            viewBox="0 0 380 128"
            fill="none"
            className="w-[240px] sm:w-[310px] lg:w-auto lg:h-[clamp(58px,10svh,116px)] h-auto"
          >
            <path
              d="M8 6 C34 54, 114 114, 188 104 C216 100, 232 76, 224 56 C217 38, 198 38, 188 54 C180 38, 162 34, 152 50 C142 66, 158 96, 194 104 C252 117, 326 88, 374 124"
              stroke="#F78AB0"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
