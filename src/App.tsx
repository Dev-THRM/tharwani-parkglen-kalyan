import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndHighlights } from './components/AboutAndHighlights';
import { MasterLayout } from './components/MasterLayout';
import { AmenitiesSection } from './components/AmenitiesSection';
import { FloorPlansSection } from './components/FloorPlansSection';
import { ConnectivitySection } from './components/ConnectivitySection';
import { BlogsSection } from './components/BlogsSection';
import { FaqAndContact } from './components/FaqAndContact';
import {
  EnquiryModal,
  FloatingDock,
  LegalModal,
  LightboxModal,
} from './components/ModalsAndDock';
import { Preloader, ScrollProgressBar } from './components/MotionPrimitives';
import { NAV_LINKS } from './data/siteContent';
import {
  detectTimeOfDay,
  loadTimeThemePref,
  saveTimeThemePref,
  type TimeOfDay,
  type TimeThemePref,
} from './lib/timeOfDay';

const AdminBlogStudio = lazy(() =>
  import('./components/AdminBlogStudio').then((m) => ({ default: m.AdminBlogStudio }))
);

function hashToPath(href: string): string {
  if (!href || href === '#top' || href === '/') return '/';
  return href.startsWith('#') ? `/${href.slice(1)}` : href;
}

function pathToHash(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  if (!clean || clean === '/') return '#top';
  const match = NAV_LINKS.find((l) => hashToPath(l.href) === clean);
  return match ? match.href : '#top';
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(
    () => window.location.pathname.replace(/\/+$/, '') === '/admin'
  );
  const [enquiryContext, setEnquiryContext] = useState<string | null>(null);
  const [hasSubmittedEnquiry, setHasSubmittedEnquiry] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [legalKey, setLegalKey] = useState<'disclaimer' | 'privacy' | 'terms' | null>(null);
  const [timePref, setTimePref] = useState<TimeThemePref>(() => loadTimeThemePref());
  const [clockTheme, setClockTheme] = useState<TimeOfDay>(() => detectTimeOfDay());
  const lenisRef = useRef<Lenis | null>(null);

  const activeTimeTheme: TimeOfDay = timePref === 'auto' ? clockTheme : timePref;

  useEffect(() => {
    document.documentElement.dataset.timeTheme = activeTimeTheme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', activeTimeTheme === 'night' ? '#0d1e14' : '#ffffff');
    }
  }, [activeTimeTheme]);

  useEffect(() => {
    if (timePref !== 'auto') return;
    setClockTheme(detectTimeOfDay());
    const id = window.setInterval(() => {
      setClockTheme(detectTimeOfDay());
    }, 60_000);
    return () => window.clearInterval(id);
  }, [timePref]);

  const handleSelectTimePref = useCallback((pref: TimeThemePref) => {
    setTimePref(pref);
    saveTimeThemePref(pref);
    if (pref === 'auto') setClockTheme(detectTimeOfDay());
  }, []);

  // Protect images and site text from copying / dragging (keep form fields & /admin editor editable)
  useEffect(() => {
    const isEditable = (target: EventTarget | null) => {
      const el = target as HTMLElement | null;
      if (!el) return false;
      const tag = el.tagName;
      return (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        el.isContentEditable
      );
    };
    const blockImgAction = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target && target.tagName === 'IMG') {
        e.preventDefault();
      }
    };
    const blockTextCopy = (e: Event) => {
      if (isAdminRoute || isEditable(e.target)) return;
      e.preventDefault();
    };
    const blockContextMenu = (e: Event) => {
      if (isAdminRoute) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'IMG' || !isEditable(target))) {
        e.preventDefault();
      }
    };
    document.addEventListener('contextmenu', blockContextMenu);
    document.addEventListener('dragstart', blockImgAction);
    document.addEventListener('copy', blockTextCopy);
    document.addEventListener('cut', blockTextCopy);
    document.addEventListener('selectstart', blockTextCopy);
    return () => {
      document.removeEventListener('contextmenu', blockContextMenu);
      document.removeEventListener('dragstart', blockImgAction);
      document.removeEventListener('copy', blockTextCopy);
      document.removeEventListener('cut', blockTextCopy);
      document.removeEventListener('selectstart', blockTextCopy);
    };
  }, [isAdminRoute]);

  useEffect(() => {
    if (isAdminRoute) {
      const onPopAdmin = () => {
        setIsAdminRoute(window.location.pathname.replace(/\/+$/, '') === '/admin');
      };
      window.addEventListener('popstate', onPopAdmin);
      return () => window.removeEventListener('popstate', onPopAdmin);
    }

    // Only run Lenis on fine-pointer desktop; keep native 120Hz momentum scrolling on mobile
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const lenis = isFinePointer
      ? new Lenis({
          duration: 0.9,
          easing: (t) => 1 - Math.pow(1 - t, 3.2),
          smoothWheel: true,
        })
      : null;
    lenisRef.current = lenis;

    let rafId = 0;
    if (lenis) {
      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    // Strip any legacy hash (#top etc.) on initial load and deep-link to path section
    const initialHref = window.location.hash
      ? window.location.hash
      : pathToHash(window.location.pathname);

    if (window.location.hash) {
      window.history.replaceState(null, '', hashToPath(window.location.hash));
    }

    let deepLinkTimer: number | null = null;
    if (initialHref !== '#top') {
      deepLinkTimer = window.setTimeout(() => {
        const el = document.querySelector(initialHref) as HTMLElement | null;
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, { offset: -84, duration: 0.9, immediate: false });
          } else {
            const y = el.getBoundingClientRect().top + window.scrollY - 76;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }
      }, 260);
    }

    // Handle browser back / forward buttons cleanly
    const onPopState = () => {
      if (window.location.pathname.replace(/\/+$/, '') === '/admin') {
        setIsAdminRoute(true);
        return;
      }
      const targetHref = pathToHash(window.location.pathname);
      if (targetHref === '#top') {
        if (lenis) lenis.scrollTo(0, { duration: 1.0 });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.querySelector(targetHref) as HTMLElement | null;
        if (el) {
          if (lenis) lenis.scrollTo(el, { offset: -84, duration: 1.0 });
          else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('popstate', onPopState);

    return () => {
      window.removeEventListener('popstate', onPopState);
      if (deepLinkTimer) window.clearTimeout(deepLinkTimer);
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
      lenisRef.current = null;
    };
  }, [isAdminRoute]);

  const scrollToSection = useCallback(
    (href: string, onDone?: () => void, pushHistory = true) => {
      if (href === '/admin') {
        window.history.pushState(null, '', '/admin');
        setIsAdminRoute(true);
        window.scrollTo({ top: 0 });
        return;
      }
      const normalizedHash = href === '/' ? '#top' : href;
      const nextPath = hashToPath(normalizedHash);

      if (pushHistory && window.location.pathname !== nextPath) {
        window.history.pushState(null, '', nextPath);
      }

      const lenis = lenisRef.current;
      if (normalizedHash === '#top') {
        if (lenis) {
          lenis.scrollTo(0, {
            duration: 1.15,
            easing: (t) => 1 - Math.pow(1 - t, 3.5),
            onComplete: () => onDone?.(),
          });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          onDone?.();
        }
        return;
      }

      const target = document.querySelector(normalizedHash) as HTMLElement | null;
      if (!target) {
        onDone?.();
        return;
      }

      if (lenis) {
        lenis.scrollTo(target, {
          offset: -84,
          duration: 1.25,
          easing: (t) => 1 - Math.pow(1 - t, 3.5),
          onComplete: () => onDone?.(),
        });
      } else {
        const y = target.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: y, behavior: 'smooth' });
        onDone?.();
      }
    },
    []
  );

  const openEnquire = (ctx: string) => setEnquiryContext(ctx);
  const openLightbox = (src: string, title: string) => setLightbox({ src, title });

  // Auto-open enquiry popup every 20 seconds while closed (stops after visitor submits)
  useEffect(() => {
    if (isAdminRoute || hasSubmittedEnquiry) return;
    if (enquiryContext !== null || lightbox !== null || legalKey !== null) return;

    const timerId = window.setTimeout(() => {
      setEnquiryContext('Enquire Now — Exclusive Launch Details');
    }, 20_000);

    return () => window.clearTimeout(timerId);
  }, [isAdminRoute, hasSubmittedEnquiry, enquiryContext, lightbox, legalKey]);

  if (isAdminRoute) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#2f6f46] text-[#d5ebdd] flex items-center justify-center text-sm font-semibold">
              Loading Blog Studio...
            </div>
          }
        >
          <AdminBlogStudio
            onExit={() => {
              window.history.pushState(null, '', '/');
              setIsAdminRoute(false);
              window.scrollTo({ top: 0 });
            }}
          />
        </Suspense>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f7faf7] text-[#1b221e]">
        <Preloader />
        <ScrollProgressBar />
        <Navbar
          onEnquire={openEnquire}
          onNavigate={scrollToSection}
          isNight={activeTimeTheme === 'night'}
        />

        <main>
          <Hero
            onEnquire={openEnquire}
            onNavigate={scrollToSection}
            timeTheme={activeTimeTheme}
            timePref={timePref}
            onSelectTimePref={handleSelectTimePref}
          />
          <AboutAndHighlights onEnquire={openEnquire} />
          <MasterLayout onOpenLightbox={openLightbox} />
          <AmenitiesSection onOpenLightbox={openLightbox} onEnquire={openEnquire} />
          <FloorPlansSection onEnquire={openEnquire} />
          <ConnectivitySection onEnquire={openEnquire} />
          <BlogsSection onEnquire={openEnquire} />
          <FaqAndContact
            onEnquire={openEnquire}
            onOpenLegal={(k) => setLegalKey(k)}
            onNavigate={scrollToSection}
          />
        </main>

        <FloatingDock onEnquire={openEnquire} onScrollTop={() => scrollToSection('#top')} />

        <EnquiryModal
          open={enquiryContext !== null}
          context={enquiryContext ?? ''}
          onClose={() => setEnquiryContext(null)}
          onSubmitted={() => setHasSubmittedEnquiry(true)}
        />
        <LightboxModal image={lightbox} onClose={() => setLightbox(null)} />
        <LegalModal docKey={legalKey} onClose={() => setLegalKey(null)} />
      </div>
    </MotionConfig>
  );
}
