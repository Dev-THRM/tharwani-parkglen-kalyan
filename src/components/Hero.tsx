import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  Sunrise,
  Sunset,
} from 'lucide-react';
import { HERO_STATS } from '../data/siteContent';
import {
  TIME_THEME_META,
  type TimeOfDay,
  type TimeThemePref,
} from '../lib/timeOfDay';
import {
  AnimatedCounter,
  EASE_LUXURY,
  MagneticWrap,
} from './MotionPrimitives';

interface HeroProps {
  onEnquire: (context: string) => void;
  onNavigate: (href: string) => void;
  timeTheme: TimeOfDay;
  timePref: TimeThemePref;
  onSelectTimePref: (pref: TimeThemePref) => void;
}

interface HeroSlide {
  src: string;
  alt: string;
  label: string;
  timeOfDay: TimeOfDay;
  objectPosition: string;
  isDark?: boolean;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/images/project/real-elevation-3.jpg',
    alt: 'Tharwani Parkglen Kalyan West morning sunrise elevation',
    label: 'Morning Sunrise',
    timeOfDay: 'morning',
    objectPosition: '50% 10%',
  },
  {
    src: '/images/project/real-elevation-2.jpg',
    alt: 'Tharwani Parkglen Kalyan West bright afternoon blue sky elevation',
    label: 'Afternoon Sky',
    timeOfDay: 'day',
    objectPosition: '50% 0%',
  },
  {
    src: '/images/project/real-elevation-7.jpg',
    alt: 'Tharwani Parkglen Kalyan West daytime nature waterfront view',
    label: 'Daytime Waterfront',
    timeOfDay: 'day',
    objectPosition: '50% 0%',
  },
  {
    src: '/images/project/real-elevation-1.jpg',
    alt: 'Tharwani Parkglen Kalyan West evening sunset elevation',
    label: 'Evening Sunset',
    timeOfDay: 'evening',
    objectPosition: '50% 0%',
  },
  {
    src: '/images/project/real-elevation-8.jpg',
    alt: 'Tharwani Parkglen Kalyan West illuminated night aerial view',
    label: 'Night Aerial',
    timeOfDay: 'night',
    objectPosition: '50% 38%',
    isDark: true,
  },
];

function slideIndicesForTime(theme: TimeOfDay): number[] {
  const matches = HERO_SLIDES.reduce<number[]>((acc, s, idx) => {
    if (s.timeOfDay === theme) acc.push(idx);
    return acc;
  }, []);
  return matches.length > 0 ? matches : [0];
}

const SLIDE_INTERVAL_MS = 3500;

const THEME_BUTTONS: { id: TimeOfDay; label: string; Icon: React.ElementType }[] = [
  { id: 'morning', label: 'Morning', Icon: Sunrise },
  { id: 'day', label: 'Afternoon', Icon: Sun },
  { id: 'evening', label: 'Evening', Icon: Sunset },
  { id: 'night', label: 'Night', Icon: Moon },
];

export function Hero({
  onEnquire,
  onNavigate,
  timeTheme,
  timePref,
  onSelectTimePref,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [slideIdx, setSlideIdx] = useState<number>(() => slideIndicesForTime(timeTheme)[0]);
  const [manualBrowse, setManualBrowse] = useState(false);
  const [paused, setPaused] = useState(false);

  // Lock Hero image to the real Drive elevation(s) matching the current time of day
  useEffect(() => {
    setManualBrowse(false);
    setSlideIdx(slideIndicesForTime(timeTheme)[0]);
  }, [timeTheme]);

  // If the active time of day has multiple matching Drive views (e.g. Afternoon), cycle smoothly among only those views
  useEffect(() => {
    if (paused || manualBrowse) return;
    const matching = slideIndicesForTime(timeTheme);
    if (matching.length <= 1) return;
    const id = window.setInterval(() => {
      setSlideIdx((prev) => {
        const pos = matching.indexOf(prev);
        return matching[(pos + 1) % matching.length];
      });
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, manualBrowse, timeTheme]);

  const goPrev = () => {
    setManualBrowse(true);
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };
  const goNext = () => {
    setManualBrowse(true);
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };
  const goToSlide = (idx: number) => {
    setManualBrowse(true);
    setSlideIdx(idx);
  };
  const handleSelectTime = (pref: TimeThemePref) => {
    setManualBrowse(false);
    onSelectTimePref(pref);
    const nextTheme = pref === 'auto' ? timeTheme : pref;
    setSlideIdx(slideIndicesForTime(nextTheme)[0]);
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  const activeSlide = HERO_SLIDES[slideIdx];
  const isNight = Boolean(activeSlide.isDark);

  const sectionBg = isNight ? 'bg-[#0d1e14]' : 'bg-[#f7faf7]';

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`relative min-h-[100svh] flex flex-col justify-between overflow-hidden transition-colors duration-700 ${sectionBg}`}
    >
      {/* Parallax Real Architectural Slider — smoothly cycles all 5 Google Drive elevation renders */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={activeSlide.src}
            src={activeSlide.src}
            alt={activeSlide.alt}
            width={1440}
            height={810}
            fetchPriority={slideIdx === 0 ? 'high' : 'auto'}
            decoding="async"
            initial={{ opacity: 0, scale: 1.01 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: EASE_LUXURY }}
            style={{ objectPosition: activeSlide.objectPosition }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Light feathered left mist on desktop/Mac + soft full-width mobile wash so text stays sharp at every width */}
        <div
          style={{
            background: isNight
              ? 'linear-gradient(90deg, rgba(13,30,20,0.72) 0%, rgba(13,30,20,0.44) 28%, rgba(13,30,20,0.14) 48%, rgba(13,30,20,0) 64%)'
              : 'linear-gradient(90deg, rgba(248,250,247,0.68) 0%, rgba(248,250,247,0.48) 24%, rgba(248,250,247,0.18) 42%, rgba(248,250,247,0) 58%)',
          }}
          className="hidden sm:block pointer-events-none absolute inset-0 transition-opacity duration-700"
        />
        <div
          className={`sm:hidden pointer-events-none absolute inset-0 transition-colors duration-700 ${
            isNight
              ? 'bg-gradient-to-b from-[#0d1e14]/45 via-[#0d1e14]/40 to-[#0d1e14]/55'
              : 'bg-gradient-to-b from-[#f8faf7]/45 via-[#f8faf7]/40 to-[#f8faf7]/25'
          }`}
        />
      </motion.div>

      {/* Main Hero Copy */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-8 pt-24 sm:pt-36 pb-6 sm:pb-10 flex flex-col justify-center"
      >
        <div className="max-w-3xl">
          {/* Main Project Title */}
          <div className="overflow-hidden py-3 -my-3 px-3 -mx-3">
            <motion.h1
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.18, ease: EASE_LUXURY }}
              style={
                isNight
                  ? undefined
                  : {
                      textShadow:
                        '0 0 10px rgba(248,250,247,0.92), 0 0 24px rgba(248,250,247,0.85), 0 1px 3px rgba(248,250,247,0.95)',
                    }
              }
              className={`font-serif text-[2.35rem] min-[400px]:text-[2.8rem] sm:text-[4rem] lg:text-[4.85rem] leading-[1.12] font-bold tracking-[-0.02em] transition-colors duration-500 ${
                isNight ? 'text-[#ffffff]' : 'text-[#143520]'
              }`}
            >
              Tharwani{' '}
              <span
                className={`italic font-semibold transition-colors duration-500 ${
                  isNight ? 'text-[#d5ebdd]' : 'text-[#1f5232]'
                }`}
              >
                Parkglen
              </span>
            </motion.h1>
          </div>

          {/* Quote Directly Below Name */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: EASE_LUXURY }}
            className="mt-2.5 sm:mt-3.5"
          >
            <p
              style={
                isNight
                  ? undefined
                  : {
                      textShadow:
                        '0 0 10px rgba(248,250,247,0.95), 0 0 22px rgba(248,250,247,0.9), 0 1px 2px rgba(248,250,247,0.98)',
                    }
              }
              className={`font-serif italic text-[1.2rem] min-[400px]:text-[1.35rem] sm:text-[1.9rem] lg:text-[2.2rem] font-semibold leading-snug transition-colors duration-500 ${
                isNight ? 'text-[#eef4ef]' : 'text-[#1f5232]'
              }`}
            >
              Where Family Luxury Moments Begin
            </p>
          </motion.div>

          {/* Sleek Luxury CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: EASE_LUXURY }}
            className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-3.5"
          >
            <MagneticWrap className="w-full sm:w-auto">
              <a
                href="/master-layout"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#master-layout');
                }}
                className={`group btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-12 sm:h-[52px] rounded-full px-6 sm:px-7 text-[14px] font-semibold tracking-[0.01em] transition-all duration-300 ease-out hover:-translate-y-0.5 cursor-pointer border ${
                  isNight
                    ? 'bg-[#ffffff] hover:bg-[#e6f2ea] text-[#0f2217] border-[#ffffff]'
                    : 'bg-[#2f6f46] hover:bg-[#3e8a59] text-[#ffffff] border-[#2f6f46]'
                }`}
              >
                <span>Explore Master Plan</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
              </a>
            </MagneticWrap>

            <MagneticWrap className="w-full sm:w-auto">
              <button
                onClick={() => onEnquire('Schedule Site Visit Appointment')}
                className={`group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-12 sm:h-[52px] rounded-full px-6 sm:px-7 border text-[14px] font-semibold tracking-[0.01em] transition-all duration-300 ease-out hover:-translate-y-0.5 cursor-pointer ${
                  isNight
                    ? 'border-[#d5ebdd]/40 bg-[#0f2419]/82 hover:bg-[#163022] text-[#ffffff]'
                    : 'border-[#c6dacb] bg-[#ffffff] hover:bg-[#eef4ef] text-[#2f6f46]'
                }`}
              >
                <CalendarCheck
                  className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 ${
                    isNight ? 'text-[#d5ebdd]' : 'text-[#327a4d]'
                  }`}
                  strokeWidth={1.9}
                />
                <span>Schedule Appointment</span>
              </button>
            </MagneticWrap>
          </motion.div>
        </div>

        {/* Floating Scroll Mouse Indicator */}
        <motion.a
          href="/about"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#about');
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 0.7 }}
          aria-label="Scroll down"
          className={`hidden lg:flex flex-col items-center gap-2 absolute right-8 bottom-12 rounded-full py-2.5 px-1.5 backdrop-blur-md border transition-colors ${
            isNight
              ? 'text-[#d5ebdd] bg-[#0f2419]/82 border-[#d5ebdd]/26 hover:border-[#ffffff]'
              : 'text-[#2f6f46] bg-[#f7faf7]/84 border-[#c6dacb] hover:text-[#327a4d]'
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.26em] [writing-mode:vertical-rl]">
            Scroll
          </span>
          <div
            className={`w-6 h-10 rounded-full border-2 flex justify-center pt-2 ${
              isNight ? 'border-[#d5ebdd]/65' : 'border-[#2f6f46]/65'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full animate-scroll-dot ${
                isNight ? 'bg-[#d5ebdd]' : 'bg-[#2f6f46]'
              }`}
            />
          </div>
        </motion.a>
      </motion.div>

      {/* Bottom Stats Dock + Slider Controls & Time-of-Day Switcher */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-8 pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-10">
        {/* Compact Controls Row: Elevation Slide Dots (left) + Time-of-Day Pill (right) */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
          {/* Slider Prev / Progress Dots / Next */}
          <div
            className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 backdrop-blur-xl border transition-colors duration-500 ${
              isNight
                ? 'bg-[#0f2419]/85 border-[#d5ebdd]/24 text-[#d5ebdd]'
                : 'bg-[#f7faf7]/90 border-[#c6dacb] text-[#2f6f46]'
            }`}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous elevation view"
              className="w-6 h-6 rounded-full flex items-center justify-center opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-1.5 px-1">
              {HERO_SLIDES.map((s, idx) => {
                const isCurr = idx === slideIdx;
                return (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`View ${s.label}`}
                    title={s.label}
                    className={`h-1.5 rounded-full transition-all duration-400 cursor-pointer ${
                      isCurr
                        ? isNight
                          ? 'w-6 bg-[#ffffff]'
                          : 'w-6 bg-[#2f6f46]'
                        : isNight
                          ? 'w-1.5 bg-[#d5ebdd]/40 hover:bg-[#d5ebdd]/80'
                          : 'w-1.5 bg-[#2f6f46]/30 hover:bg-[#2f6f46]/70'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next elevation view"
              className="w-6 h-6 rounded-full flex items-center justify-center opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-[0.1em] pr-2 pl-1 border-l border-current/20 opacity-80">
              {activeSlide.label}
            </span>
          </div>

          {/* Compact Time-of-Day Pill Switcher */}
          <div
            role="group"
            aria-label="Time of day theme"
            className={`inline-flex items-center gap-0.5 rounded-full p-1 backdrop-blur-xl border transition-colors duration-500 ${
              isNight
                ? 'bg-[#0f2419]/85 border-[#d5ebdd]/24 text-[#d5ebdd]'
                : 'bg-[#f7faf7]/90 border-[#c6dacb] text-[#2f6f46]'
            }`}
          >
            <button
              type="button"
              onClick={() => handleSelectTime('auto')}
              title={`Auto (${TIME_THEME_META[timeTheme].label})`}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                timePref === 'auto'
                  ? isNight
                    ? 'bg-[#ffffff] text-[#2f6f46]'
                    : 'bg-[#2f6f46] text-[#ffffff]'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              Auto
            </button>
            {THEME_BUTTONS.map(({ id, label, Icon }) => {
              const active = timePref === id;
              const isCurrentAuto = timePref === 'auto' && timeTheme === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectTime(id)}
                  aria-label={`${label} theme`}
                  title={`${label} theme`}
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    active
                      ? isNight
                        ? 'bg-[#ffffff] text-[#2f6f46]'
                        : 'bg-[#2f6f46] text-[#ffffff]'
                      : isCurrentAuto
                        ? isNight
                          ? 'bg-[#1a3d29] text-[#ffffff]'
                          : 'bg-[#e6f2ea] text-[#2f6f46]'
                        : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: EASE_LUXURY }}
          className={`grid grid-cols-2 lg:grid-cols-4 rounded-2xl backdrop-blur-xl divide-y lg:divide-y-0 lg:divide-x overflow-hidden border transition-colors duration-500 ${
            isNight
              ? 'bg-[#0f2419]/88 text-[#f2f7f4] divide-[#d5ebdd]/16 border-[#d5ebdd]/22'
              : 'bg-[#f7faf7]/92 text-[#2f6f46] divide-[#c6dacb] border-[#c6dacb]'
          }`}
        >
          {HERO_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.5 + i * 0.05, ease: EASE_LUXURY }}
              whileHover={{
                backgroundColor: isNight
                  ? 'rgba(59,130,84,0.78)'
                  : 'rgba(232,241,235,0.72)',
                y: -2,
              }}
              className={`px-4 py-4 sm:px-7 sm:py-6 flex flex-col justify-center transition-colors ${
                i % 2 === 1
                  ? isNight
                    ? 'border-l border-[#d5ebdd]/18 lg:border-l-0'
                    : 'border-l border-[#c6dacb] lg:border-l-0'
                  : ''
              }`}
            >
              <div
                className={`font-serif text-[1.5rem] min-[400px]:text-[1.8rem] sm:text-[2.3rem] leading-none font-bold tabular-nums transition-colors duration-500 ${
                  isNight ? 'text-[#d5ebdd]' : 'text-[#2f6f46]'
                }`}
              >
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  noComma={stat.noComma}
                />
              </div>
              <div
                className={`mt-1.5 sm:mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.18em] font-bold transition-colors duration-500 ${
                  isNight ? 'text-[#dce8e0]/78' : 'text-[#4e5852]'
                }`}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
