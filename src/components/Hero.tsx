import { useRef } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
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

const HERO_IMAGES: Record<TimeOfDay, { src: string; alt: string }> = {
  morning: {
    src: '/images/project/real-elevation-3.jpg',
    alt: 'Tharwani Parkglen Kalyan West sunrise elevation',
  },
  day: {
    src: '/images/project/real-elevation-7.jpg',
    alt: 'Tharwani Parkglen Kalyan West daylight nature waterfront view',
  },
  evening: {
    src: '/images/project/real-elevation-1.jpg',
    alt: 'Tharwani Parkglen Kalyan West evening sunset elevation',
  },
  night: {
    src: '/images/project/real-elevation-8.jpg',
    alt: 'Tharwani Parkglen Kalyan West illuminated night aerial view',
  },
};

const THEME_BUTTONS: { id: TimeOfDay; label: string; Icon: React.ElementType }[] = [
  { id: 'morning', label: 'Morning', Icon: Sunrise },
  { id: 'day', label: 'Day', Icon: Sun },
  { id: 'evening', label: 'Sunset', Icon: Sunset },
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
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  const isNight = timeTheme === 'night';
  const isEvening = timeTheme === 'evening';
  const isMorning = timeTheme === 'morning';

  // Subtle localized left fade so the REAL time-matched elevation photos stay vivid & crystal-clear
  const scrimMain = isNight
    ? 'from-[#0b2214]/90 via-[#10311d]/56 sm:via-[#10311d]/38 sm:via-[46%] to-transparent'
    : isEvening
      ? 'from-[#fff6ee]/90 via-[#fff1e2]/56 sm:via-[#fff1e2]/30 sm:via-[42%] to-transparent'
      : isMorning
        ? 'from-[#fffdf9]/90 via-[#fff6ea]/54 sm:via-[#fff6ea]/28 sm:via-[42%] to-transparent'
        : 'from-[#ffffff]/92 via-[#ffffff]/58 sm:via-[#ffffff]/28 sm:via-[42%] to-transparent';

  const scrimVertical = isNight
    ? 'from-[#0e2b1a]/82 via-transparent via-[28%] to-[#0b2214]/34'
    : 'from-[#ffffff]/52 via-transparent via-[20%] to-transparent';

  const sectionBg = isNight ? 'bg-[#0e2b1a]' : 'bg-[#ffffff]';
  const heroMedia = HERO_IMAGES[timeTheme];

  return (
    <section
      id="top"
      ref={sectionRef}
      className={`relative min-h-[100svh] flex flex-col justify-between overflow-hidden transition-colors duration-700 ${sectionBg}`}
    >
      {/* Parallax Real Architectural Background Image — switches natively with Morning / Day / Sunset / Night */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={heroMedia.src}
            src={heroMedia.src}
            alt={heroMedia.alt}
            width={1440}
            height={810}
            fetchPriority="high"
            decoding="async"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: EASE_LUXURY }}
            className="absolute inset-0 w-full h-full object-cover object-center sm:object-[62%_center] animate-kenburns"
          />
        </AnimatePresence>
        {/* Dynamic Time-of-Day Architectural Scrim */}
        <div
          className={`absolute inset-0 bg-gradient-to-r transition-all duration-700 ${scrimMain}`}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t transition-all duration-700 ${scrimVertical}`}
        />
      </motion.div>

      {/* Minimal subtle ambient edge tint — keeps real photography authentic */}
      <div
        className={`pointer-events-none absolute inset-0 z-[1] transition-opacity duration-700 ${
          isNight
            ? 'opacity-0'
            : isEvening
              ? 'opacity-100 bg-gradient-to-tr from-transparent via-transparent to-[#e06534]/22'
              : isMorning
                ? 'opacity-100 bg-gradient-to-tr from-transparent via-transparent to-[#ffd08f]/20'
                : 'opacity-0'
        }`}
      />

      {/* Main Hero Copy */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-8 pt-24 sm:pt-36 pb-6 sm:pb-10 flex flex-col justify-center"
      >
        <div className="max-w-3xl">
          {/* Main Project Title */}
          <div className="overflow-hidden pb-3 -mb-3 pr-2">
            <motion.h1
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.18, ease: EASE_LUXURY }}
              className={`font-serif text-[2.35rem] min-[400px]:text-[2.75rem] sm:text-[4rem] lg:text-[4.85rem] leading-[1.14] font-bold tracking-[-0.015em] transition-colors duration-500 ${
                isNight ? 'text-[#ffffff]' : 'text-[#143d25]'
              }`}
            >
              Tharwani{' '}
              <span
                className={`italic font-semibold transition-colors duration-500 ${
                  isNight ? 'text-[#d5ebdd]' : 'text-[#236b3e]'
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
            className="mt-3 sm:mt-4 flex items-center gap-2.5 sm:gap-3.5"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.34, ease: EASE_LUXURY }}
              style={{ transformOrigin: '0% 50%' }}
              className={`h-[2px] w-8 sm:w-12 shrink-0 transition-colors duration-500 ${
                isNight ? 'bg-[#d5ebdd]' : 'bg-[#143d25]'
              }`}
            />
            <p
              className={`font-serif italic text-[1.18rem] min-[400px]:text-[1.35rem] sm:text-[1.95rem] lg:text-[2.25rem] font-semibold leading-snug transition-colors duration-500 ${
                isNight ? 'text-[#d5ebdd]' : 'text-[#236b3e]'
              }`}
            >
              Where Family Moments Begin
            </p>
          </motion.div>

          {/* Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: EASE_LUXURY }}
            className="mt-7 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4"
          >
            <MagneticWrap className="w-full sm:w-auto">
              <a
                href="/master-layout"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#master-layout');
                }}
                className={`group btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-12 sm:h-[52px] rounded-full px-6 sm:px-7 text-[14px] font-semibold tracking-[0.01em] transition-all duration-300 ease-out hover:-translate-y-0.5 cursor-pointer ${
                  isNight
                    ? 'bg-[#ffffff] hover:bg-[#edf4ef] text-[#143d25] shadow-[0_10px_28px_rgba(0,0,0,0.3)]'
                    : 'bg-[#143d25] hover:bg-[#1f5c39] text-[#ffffff] shadow-[0_10px_28px_rgba(20,61,37,0.2)] hover:shadow-[0_14px_34px_rgba(20,61,37,0.28)]'
                }`}
              >
                <span>Explore Master Plan</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
              </a>
            </MagneticWrap>

            <MagneticWrap className="w-full sm:w-auto">
              <button
                onClick={() => onEnquire('Schedule Site Visit Appointment')}
                className={`group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-12 sm:h-[52px] rounded-full px-6 sm:px-7 border backdrop-blur-md text-[14px] font-semibold tracking-[0.01em] transition-all duration-300 ease-out hover:-translate-y-0.5 cursor-pointer ${
                  isNight
                    ? 'border-[#ffffff]/35 bg-[#0e2b1a]/55 text-[#ffffff] hover:bg-[#ffffff]/12 hover:border-[#ffffff]/70 shadow-[0_8px_24px_rgba(0,0,0,0.22)]'
                    : 'border-[#143d25]/25 bg-[#ffffff]/88 text-[#143d25] hover:bg-[#f2f7f4] hover:border-[#143d25]/60 shadow-[0_8px_24px_rgba(20,61,37,0.08)]'
                }`}
              >
                <CalendarCheck
                  className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 ${
                    isNight ? 'text-[#d5ebdd]' : 'text-[#236b3e]'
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
          className={`hidden lg:flex flex-col items-center gap-2 absolute right-8 bottom-12 rounded-full py-2.5 px-1.5 backdrop-blur-md border transition-colors shadow-sm ${
            isNight
              ? 'text-[#d5ebdd] bg-[#0e2b1a]/55 border-[#d5ebdd]/30 hover:border-[#ffffff]'
              : 'text-[#143d25] bg-[#ffffff]/80 border-[#c7dfd0] hover:text-[#236b3e]'
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.26em] [writing-mode:vertical-rl]">
            Scroll
          </span>
          <div
            className={`w-6 h-10 rounded-full border-2 flex justify-center pt-2 ${
              isNight ? 'border-[#d5ebdd]/65' : 'border-[#143d25]/65'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full animate-scroll-dot ${
                isNight ? 'bg-[#d5ebdd]' : 'bg-[#143d25]'
              }`}
            />
          </div>
        </motion.a>
      </motion.div>

      {/* Bottom Stats Dock + Subtle Time-of-Day Atmosphere Switcher */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-8 pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-10">
        {/* Compact Time-of-Day Pill Switcher */}
        <div className="mb-3 flex items-center justify-center sm:justify-end">
          <div
            role="group"
            aria-label="Time of day theme"
            className={`inline-flex items-center gap-0.5 rounded-full p-1 backdrop-blur-xl border transition-colors duration-500 shadow-sm ${
              isNight
                ? 'bg-[#0e2b1a]/80 border-[#d5ebdd]/25 text-[#d5ebdd]'
                : 'bg-[#ffffff]/88 border-[#c7dfd0] text-[#143d25]'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelectTimePref('auto')}
              title={`Auto (${TIME_THEME_META[timeTheme].label})`}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                timePref === 'auto'
                  ? isNight
                    ? 'bg-[#ffffff] text-[#143d25]'
                    : 'bg-[#143d25] text-[#ffffff]'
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
                  onClick={() => onSelectTimePref(id)}
                  aria-label={`${label} theme`}
                  title={`${label} theme`}
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    active
                      ? isNight
                        ? 'bg-[#ffffff] text-[#143d25]'
                        : 'bg-[#143d25] text-[#ffffff]'
                      : isCurrentAuto
                        ? isNight
                          ? 'bg-[#1a3d29] text-[#ffffff]'
                          : 'bg-[#e6f2ea] text-[#143d25]'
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
              ? 'bg-[#0e2b1a]/82 text-[#ffffff] divide-[#d5ebdd]/18 border-[#d5ebdd]/25 shadow-[0_24px_60px_rgba(0,0,0,0.42)]'
              : isEvening
                ? 'bg-[#fffaf4]/90 text-[#143d25] divide-[#e4cfc0] border-[#e4cfc0] shadow-[0_20px_50px_rgba(92,46,24,0.12)]'
                : 'bg-[#ffffff]/92 text-[#143d25] divide-[#c7dfd0] border-[#c7dfd0] shadow-[0_20px_50px_rgba(20,61,37,0.12)]'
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
                  ? 'rgba(27,79,49,0.78)'
                  : 'rgba(232,241,235,0.72)',
                y: -2,
              }}
              className={`px-4 py-4 sm:px-7 sm:py-6 flex flex-col justify-center transition-colors ${
                i % 2 === 1
                  ? isNight
                    ? 'border-l border-[#d5ebdd]/18 lg:border-l-0'
                    : isEvening
                      ? 'border-l border-[#e4cfc0] lg:border-l-0'
                      : 'border-l border-[#c7dfd0] lg:border-l-0'
                  : ''
              }`}
            >
              <div
                className={`font-serif text-[1.5rem] min-[400px]:text-[1.8rem] sm:text-[2.3rem] leading-none font-bold tabular-nums transition-colors duration-500 ${
                  isNight ? 'text-[#d5ebdd]' : 'text-[#143d25]'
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
