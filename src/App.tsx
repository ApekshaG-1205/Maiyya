import { useState, useCallback, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { OpeningSplash, type SplashPhase } from './components/OpeningSplash';
import { HeroSection } from './components/HeroSection';
import { PurposeSection } from './components/PurposeSection';
import { JourneysSection, type JourneyKey } from './components/JourneysSection';
import { PartnerSection } from './components/PartnerSection';
import { FounderSection } from './components/FounderSection';
import { ReviewsSection } from './components/ReviewsSection';
import { DownloadSection } from './components/DownloadSection';
import { FooterSection } from './components/FooterSection';
import { InfoModal, type ModalContent } from './components/InfoModal';
import { getPolicyForPath, PolicyPage } from './components/PolicyPage';

const MODAL_CONTENT: Record<string, ModalContent> = {
  download: {
    id: 'download',
    eyebrow: 'THE MAIYA APP',
    title: 'Download Maiya',
    description:
      'Carry gentle daily guidance, cycle and pregnancy tracking, and partner updates in one calm place designed around you.',
    accentColor: '#3666EE',
    bullets: [
      'Personalized tracks for trying to conceive, pregnancy, and postpartum care',
      'Private, encrypted health notes and upcoming appointment reminders',
      'Seamless partner pairing with simple invite codes',
    ],
  },
  ttc: {
    id: 'ttc',
    eyebrow: 'TRYING TO CONCEIVE',
    title: 'Plan with calm clarity',
    description:
      'Understand your natural rhythm without overwhelm. Maiya turns daily check-ins into gentle fertile window insights and encouraging tips.',
    accentColor: '#8B6CF6',
    bullets: [
      'Cycle and fertile window predictions tailored to your history',
      'Gentle mood, sleep, and symptom check-ins',
      'Daily wellness notes crafted for hopeful parents',
    ],
  },
  pregnant: {
    id: 'pregnant',
    eyebrow: 'PREGNANT',
    title: 'Every week, side by side',
    description:
      'Follow your baby’s milestones week by week while keeping space for your own comfort, rest, and questions between visits.',
    accentColor: '#F4587F',
    bullets: [
      'Week-by-week baby growth updates and trimester guides',
      'Daily affirmations and calm breathing prompts',
      'Appointment tracker and question checklist for care visits',
    ],
  },
  'new-mother': {
    id: 'new-mother',
    eyebrow: 'NEW MOTHER',
    title: 'Care for baby, care for you',
    description:
      'The fourth trimester brings big shifts and quiet magic. Maiya supports feeding, sleep rhythms, and your own emotional recovery.',
    accentColor: '#5379F4',
    bullets: [
      'Postpartum wellbeing check-ins and recovery guidance',
      'Gentle baby care tips for feeding, soothing, and milestones',
      'Shared partner view so support stays coordinated',
    ],
  },
  partner: {
    id: 'partner',
    eyebrow: 'PARTNER PAIRING',
    title: 'Connected in three simple steps',
    description:
      'Invite your partner so they can follow your stage, read helpful weekly context, and know exactly how to show up for you.',
    accentColor: '#F4587F',
    bullets: [
      '01 — Create your private invite right inside the Maiya app',
      '02 — Share your one-time pairing code with your partner',
      '03 — Stay synced on milestones, health tips, and baby care updates',
    ],
  },
  faqs: {
    id: 'faqs',
    eyebrow: 'FAQS',
    title: 'Common questions',
    description: 'Everything you might want to know before starting your journey with Maiya.',
    accentColor: '#5379F4',
    faqs: [
      {
        q: 'Who is Maiya made for?',
        a: 'Maiya supports women who are trying to conceive, currently pregnant, or navigating early motherhood — and the partners walking beside them.',
      },
      {
        q: 'Can I switch stages inside the app?',
        a: 'Yes. Move seamlessly from trying to conceive to pregnancy, and onward to postpartum and baby care whenever you are ready.',
      },
      {
        q: 'Does partner pairing share all of my private notes?',
        a: 'You stay in complete control. Choose which updates, milestones, and care reminders your partner can see.',
      },
      {
        q: 'Does Maiya replace medical advice?',
        a: 'No. Maiya supports daily wellbeing, education, and organization, and does not replace care or advice from a qualified healthcare professional.',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    eyebrow: 'LEGAL',
    title: 'Privacy policy',
    description:
      'Your personal notes, cycle details, and family updates belong strictly to you. Maiya never sells your health data and keeps sensitive records protected.',
    accentColor: '#5379F4',
    bullets: [
      'You control what is shared with a linked partner',
      'Delete or export your account data at any time',
      'Built with calm, privacy-first defaults from day one',
    ],
  },
  terms: {
    id: 'terms',
    eyebrow: 'LEGAL',
    title: 'Terms of use',
    description:
      'Maiya provides educational guidance and wellbeing tracking tools. Always consult your doctor, midwife, or healthcare provider for medical concerns.',
    accentColor: '#5379F4',
  },
  cookies: {
    id: 'cookies',
    eyebrow: 'LEGAL',
    title: 'Cookie policy',
    description:
      'We keep cookies minimal — using only what is necessary to ensure smooth browsing, accessibility preferences, and reliable performance.',
    accentColor: '#5379F4',
  },
  support: {
    id: 'support',
    eyebrow: 'SUPPORT',
    title: 'Contact & support',
    description:
      'Have a question about Maiya, pairing codes, or your account? Reach our care team anytime at care@maiya.app and we will respond promptly.',
    accentColor: '#F4587F',
  },
};

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
    if (img.complete) resolve();
  });
}

export default function App() {
  const policy = getPolicyForPath(window.location.pathname);
  const [activeModal, setActiveModal] = useState<ModalContent | null>(null);
  const [storeNotice, setStoreNotice] = useState<string | null>(null);

  // Run the choreographed opening intro strictly once per landing page load
  const [shouldRunIntro] = useState<boolean>(() => {
    if (policy || typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [splashPhase, setSplashPhase] = useState<SplashPhase>(() =>
    shouldRunIntro ? 'preload' : 'done'
  );
  const [introStarted, setIntroStarted] = useState<boolean>(false);
  const [introFastForward, setIntroFastForward] = useState<boolean>(false);
  const finishedRef = useRef<boolean>(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const html = document.documentElement;
    if (!shouldRunIntro) {
      html.removeAttribute('data-maiya-intro');
      return;
    }

    let cancelled = false;
    const clearTimers = () => {
      for (const id of timersRef.current) window.clearTimeout(id);
      timersRef.current = [];
    };

    const finishEarly = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      clearTimers();
      html.removeAttribute('data-maiya-intro');
      setIntroStarted(true);
      setIntroFastForward(true);
      setSplashPhase((prev) => (prev === 'done' ? 'done' : 'fast-exit'));
      const tEnd = window.setTimeout(() => {
        if (!cancelled) setSplashPhase('done');
      }, 280);
      timersRef.current.push(tEnd);
    };

    const onEarlyKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ' || e.key === 'End') {
        finishEarly();
      }
    };

    // Listen for early scroll intent so the intro yields smoothly instead of fighting the user
    const onIntent = () => finishEarly();
    window.addEventListener('wheel', onIntent, { passive: true });
    window.addEventListener('touchmove', onIntent, { passive: true });
    window.addEventListener('keydown', onEarlyKey);

    const startTimeline = () => {
      if (cancelled || finishedRef.current) return;
      // Switch from initial HTML #initial-maiya-splash to React's identical curtain + lock scroll
      html.setAttribute('data-maiya-intro', 'lock');
      setIntroStarted(true);
      // t = 0.0s: trigger logo fade+scale (CSS delay 100ms handles 0.1-0.6s)
      setSplashPhase('logo-in');

      // t = 0.9s: slide curtain up & glide same logo element to navbar (0.9-1.9s)
      timersRef.current.push(
        window.setTimeout(() => {
          if (!cancelled && !finishedRef.current) setSplashPhase('sliding');
        }, 900)
      );

      // t = 1.9s: exact logo handoff to navbar & unlock scrolling immediately
      timersRef.current.push(
        window.setTimeout(() => {
          if (!cancelled && !finishedRef.current) {
            html.removeAttribute('data-maiya-intro');
            setSplashPhase('done');
          }
        }, 1900)
      );

      // t = 3.85s: full intro complete; detach early-scroll listeners
      timersRef.current.push(
        window.setTimeout(() => {
          finishedRef.current = true;
          window.removeEventListener('wheel', onIntent);
          window.removeEventListener('touchmove', onIntent);
          window.removeEventListener('keydown', onEarlyKey);
        }, 3850)
      );
    };

    // Preload fonts, logo mark, and hero phone image, capped strictly at 1.5s
    const fontsReady =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();
    const assetsReady = Promise.all([
      fontsReady,
      preloadImage('/assets/extracted/maiya-splash-logo.png'),
      preloadImage('/assets/extracted/maiya-icon.png'),
      preloadImage('/assets/extracted/hero-phone.png'),
    ]).then(() => undefined);
    const maxWait = new Promise<void>((resolve) => {
      timersRef.current.push(window.setTimeout(resolve, 1500));
    });

    Promise.race([assetsReady, maxWait]).then(() => {
      requestAnimationFrame(() => startTimeline());
    });

    return () => {
      cancelled = true;
      clearTimers();
      window.removeEventListener('wheel', onIntent);
      window.removeEventListener('touchmove', onIntent);
      window.removeEventListener('keydown', onEarlyKey);
      html.removeAttribute('data-maiya-intro');
    };
  }, [shouldRunIntro]);

  const openModal = useCallback((key: string) => {
    setStoreNotice(null);
    setActiveModal(MODAL_CONTENT[key] ?? MODAL_CONTENT.download);
  }, []);

  const handleStoreSelect = useCallback((store: 'Google Play' | 'App Store') => {
    setStoreNotice(`Opening Maiya on ${store} — thank you for choosing Maiya.`);
    setActiveModal((current) => current ?? MODAL_CONTENT.download);
  }, []);

  const handleSelectJourney = useCallback((journey: JourneyKey) => {
    openModal(journey);
  }, [openModal]);

  return (
    <div className="min-h-screen w-full bg-white text-[#2E2240]">
      {splashPhase !== 'done' && <OpeningSplash phase={splashPhase} />}

      <Header
        onDownload={() => openModal('download')}
        onOpenFaqs={() => openModal('faqs')}
        introPhase={splashPhase}
      />

      {policy ? (
        <PolicyPage policy={policy} />
      ) : (
        <main>
          <HeroSection
            onStoreSelect={handleStoreSelect}
            onBeginJourney={() => openModal('download')}
            introActive={shouldRunIntro}
            introStarted={introStarted}
            introFastForward={introFastForward}
          />
          <PurposeSection />
          <JourneysSection onSelectJourney={handleSelectJourney} />
          <PartnerSection onSeePairingWorks={() => openModal('partner')} />
          <FounderSection />
          <ReviewsSection />
          <DownloadSection onStoreSelect={handleStoreSelect} />
        </main>
      )}

      <FooterSection
        onOpenFaqs={() => openModal('faqs')}
        onOpenPartner={() => openModal('partner')}
        onOpenLegal={(kind) => openModal(kind)}
      />

      {!policy && <InfoModal
        modal={activeModal}
        onClose={() => {
          setActiveModal(null);
          setStoreNotice(null);
        }}
        onStoreSelect={handleStoreSelect}
        storeNotice={storeNotice}
      />}
    </div>
  );
}
