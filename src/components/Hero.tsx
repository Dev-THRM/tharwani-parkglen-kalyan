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
  isDark?: boolean;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/images/project/real-elevation-3.jpg',
    alt: 'Tharwani Parkglen Kalyan West morning sunrise elevation',
    label: 'Morning Sunrise',
    timeOfDay: 'morning',
  },
  {
    src: '/images/project/real-elevation-2.jpg',
    alt: 'Tharwani Parkglen Kalyan West bright afternoon blue sky elevation',
    label: 'Afternoon Sky',
    timeOfDay: 'day',
  },
  {
    src: '/images/project/real-elevation-7.jpg',
    alt: 'Tharwani Parkglen Kalyan West daytime nature waterfront view',
    label: 'Daytime Waterfront',
    timeOfDay: 'day',
  },
  {
    src: '/images/project/real-elevation-1.jpg',
    alt: 'Tharwani Parkglen Kalyan West evening sunset elevation',
    label: 'Evening Sunset',
    timeOfDay: 'evening',
  },
  {
    src: '/images/project/real-elevation-8.jpg',
    alt: 'Tharwani Parkglen Kalyan West illuminated night aerial view',
    label: 'Night Aerial',
    timeOfDay: 'night',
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
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.01, 1.06]);

  const activeSlide = HERO_SLIDES[slideIdx];
  const isNight = Boolean(activeSlide.isDark);

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`relative min-h-[100svh] flex flex-col overflow-hidden transition-colors duration-700 ${
        isNight ? 'bg-[#1d472c]' : 'bg-[#f7faf7]'
      }`}
    >
      {/* Pure, 100% Unobstructed Real Architectural Photography — Zero Box, Zero Scrim, Zero Shadow */}
      <div className="relative flex-1 min-h-[46svh] sm:min-h-[54svh] lg:min-h-[64svh] w-full overflow-hidden">
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 will-change-transform"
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
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: EASE_LUXURY }}
              className="absolute inset-0 w-full h-full object-cover object-center animate-kenburns"
            />
          </AnimatePresence>
        </motion.div>

        {/* Minimal corner controls pinned cleanly at bottom edge of the photo */}
        <div className="absolute inset-x-0 bottom-3.5 sm:bottom-5 z-10 max-w-[1380px] mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2">
          {/* Slider Prev / Progress Dots / Next */}
          <div
            className={`inline-flex items-center gap-1 rounded-full px-2 py-1 backdrop-blur-md border transition-colors duration-500 ${
              isNight
                ? 'bg-[#1d472c]/78 border-[#d5ebdd]/25 text-[#d5ebdd]'
                : 'bg-[#f7faf7]/88 border-[#c6dacb] text-[#2f6f46]'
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

            <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-[0.12em] pr-2 pl-1.5 border-l border-current/20 opacity-85">
              {activeSlide.label}
            </span>
          </div>

          {/* Compact Time-of-Day Pill Switcher */}
          <div
            role="group"
            aria-label="Time of day theme"
            className={`inline-flex items-center gap-0.5 rounded-full p-1 backdrop-blur-md border transition-colors duration-500 ${
              isNight
                ? 'bg-[#1d472c]/78 border-[#d5ebdd]/25 text-[#d5ebdd]'
                : 'bg-[#f7faf7]/88 border-[#c6dacb] text-[#2f6f46]'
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
                          ? 'bg-[#2f6f46] text-[#ffffff]'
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
      </div>

      {/* Crisp Editorial Bottom Dock — Zero Floating Box, Zero Shadows */}
      <div
        className={`relative z-10 w-full border-t transition-colors duration-500 pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0 ${
          isNight
            ? 'bg-[#1d472c] border-[#d5ebdd]/20 text-[#ffffff]'
            : 'bg-[#f7faf7] border-[#c6dacb] text-[#1d472c]'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          {/* Identity + Actions Row */}
          <div className="py-5 sm:py-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_LUXURY }}
              className="min-w-0"
            >
              <div className="overflow-hidden pb-1 -mb-1">
                <h1
                  className={`font-serif text-[2.1rem] min-[400px]:text-[2.45rem] sm:text-[3rem] lg:text-[3.45rem] leading-[1.08] font-bold tracking-[-0.02em] transition-colors duration-500 ${
                    isNight ? 'text-[#ffffff]' : 'text-[#1d472c]'
                  }`}
                >
                  Tharwani{' '}
                  <span
                    className={`italic font-semibold transition-colors duration-500 ${
                      isNight ? 'text-[#d5ebdd]' : 'text-[#2f6f46]'
                    }`}
                  >
                    Parkglen
                  </span>
                </h1>
              </div>
              <p
                className={`mt-1.5 font-serif italic text-[1.05rem] sm:text-[1.28rem] lg:text-[1.42rem] font-medium leading-snug transition-colors duration-500 ${
                  isNight ? 'text-[#d5ebdd]' : 'text-[#28613d]'
                }`}
              >
                Where Family Luxury Moments Begin
              </p>
            </motion.div>

            {/* Sleek Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE_LUXURY }}
              className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 shrink-0"
            >
              <MagneticWrap className="w-full sm:w-auto">
                <a
                  href="/master-layout"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#master-layout');
                  }}
                  className={`group btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-12 sm:h-[50px] rounded-full px-6 sm:px-7 text-[14px] font-semibold tracking-[0.01em] transition-all duration-300 ease-out hover:-translate-y-0.5 cursor-pointer border ${
                    isNight
                      ? 'bg-[#ffffff] hover:bg-[#e6f2ea] text-[#1d472c] border-[#ffffff]'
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
                  className={`group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-12 sm:h-[50px] rounded-full px-6 sm:px-7 text-[14px] font-semibold tracking-[0.01em] transition-all duration-300 ease-out hover:-translate-y-0.5 cursor-pointer border ${
                    isNight
                      ? 'border-[#d5ebdd]/40 bg-transparent hover:bg-[#2f6f46] text-[#ffffff]'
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

          {/* Crisp Hairline-Separated Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: EASE_LUXURY }}
            className={`grid grid-cols-2 lg:grid-cols-4 border-t divide-y lg:divide-y-0 lg:divide-x transition-colors duration-500 ${
              isNight
                ? 'border-[#d5ebdd]/18 divide-[#d5ebdd]/18'
                : 'border-[#c6dacb] divide-[#c6dacb]'
            }`}
          >
            {HERO_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`py-4 sm:py-5 flex flex-col justify-center ${
                  i % 2 === 1 ? 'pl-4 sm:pl-7 border-l lg:border-l-0' : 'pr-4 sm:pr-7'
                } ${i >= 1 ? 'lg:pl-7' : ''} ${
                  i % 2 === 1
                    ? isNight
                      ? 'border-l-[#d5ebdd]/18'
                      : 'border-l-[#c6dacb]'
                    : ''
                }`}
              >
                <div
                  className={`font-serif text-[1.45rem] min-[400px]:text-[1.65rem] sm:text-[1.95rem] leading-none font-bold tabular-nums transition-colors duration-500 ${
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
                  className={`mt-1.5 text-[10px] sm:text-[10.5px] uppercase tracking-[0.16em] font-bold transition-colors duration-500 ${
                    isNight ? 'text-[#dce8e0]/78' : 'text-[#4e5852]'
                  }`}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
