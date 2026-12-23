import { useRef, useState, useCallback, useEffect } from 'react';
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

export function ReviewsSection() {
  const { ref, visible } = useReveal<HTMLElement>(0.15);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToSlide = useCallback((index: number) => {
    setActiveIndex(index);
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[index] as HTMLElement | undefined;
    if (!child) return;
    const left = child.offsetLeft - (track.clientWidth - child.offsetWidth) / 2;
    track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      if (window.innerWidth >= 1024) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;
      Array.from(track.children).forEach((el, idx) => {
        const card = el as HTMLElement;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      setActiveIndex(closestIdx);
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="reviews"
      ref={ref}
      className="relative w-full bg-white pt-16 sm:pt-20 lg:pt-[86px] pb-12 sm:pb-16 lg:pb-[74px] overflow-x-clip"
    >
      <div className="page-container relative">
        {/* Heading + purple accent strokes + rating pill */}
        <div className={`relative flex flex-col items-center text-center reveal-up ${visible ? 'is-visible' : ''}`}>
          <div className="relative inline-block">
            <h2 className="font-serif text-[32px] sm:text-[44px] lg:text-[56px] font-normal leading-[1.15] tracking-[-0.015em] text-[#262E57]">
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
              <path
                d="M14 26 L18 6"
                stroke="#A874EE"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <path
                d="M32 34 L48 16"
                stroke="#A16AEB"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <path
                d="M38 50 L60 44"
                stroke="#C59AF7"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Pink rating pill */}
          <div className="mt-6 lg:mt-7 inline-flex items-center gap-2.5 sm:gap-3 rounded-full bg-[#F5587F] px-5 sm:px-7 py-2.5 sm:py-3 text-white shadow-[0_8px_24px_rgba(245,88,127,0.22)]">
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

        {/* Review cards: 3-column grid on desktop, swipeable carousel on tablet/mobile */}
        <div
          ref={trackRef}
          className={`mt-10 sm:mt-12 flex lg:grid lg:grid-cols-3 gap-5 lg:gap-7 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-4 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          {USER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="relative flex flex-col justify-between shrink-0 w-full sm:w-[76%] md:w-[60%] lg:w-auto snap-center bg-white rounded-[22px] lg:rounded-[24px] p-6 sm:p-7 border border-[#F3EFF8] shadow-[0_14px_38px_rgba(46,34,64,0.06)] overflow-hidden min-h-[258px] lg:min-h-[268px] transition-transform duration-300 hover:-translate-y-0.5"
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
                      className="w-[54px] h-[54px] rounded-full object-cover shrink-0 bg-[#F5F4FD]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <h3 className="text-[17px] font-semibold leading-[1.25] text-[#262E57] truncate">
                        {review.name}
                      </h3>
                      <p className="mt-0.5 text-[14px] text-[#7D768D]">
                        {review.timeAgo}
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex items-center gap-1 shrink-0"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <GoldStar key={starIdx} filled={starIdx < review.rating} />
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <p className="mt-6 text-[15.5px] sm:text-[16.5px] leading-[1.52] text-[#2A2444]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              {/* Store attribution */}
              <div className="relative z-10 mt-7 flex items-center gap-2 text-[14px] font-medium text-[#5A47D6]">
                <StoreMiniIcon store={review.store} />
                <span>{review.store}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel dots */}
        <div
          className="mt-8 lg:mt-9 flex items-center justify-center gap-3"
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
                aria-label={`View review from ${review.name}`}
                onClick={() => scrollToSlide(index)}
                className={`w-[12px] h-[12px] rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F377B9] ${
                  isActive ? 'bg-[#F377B9]' : 'bg-[#E7C9F6] hover:bg-[#DCB4F2]'
                }`}
              />
            );
          })}
        </div>

        {/* Pink curved line with heart in bottom-right corner */}
        <div className="mt-2 -mb-12 sm:-mb-16 lg:-mb-[74px] flex justify-end pointer-events-none select-none" aria-hidden="true">
          <svg
            viewBox="0 0 380 128"
            fill="none"
            className="w-[240px] sm:w-[310px] lg:w-[380px] h-auto"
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
