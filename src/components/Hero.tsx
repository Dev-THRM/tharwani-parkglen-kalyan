import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  CalendarCheck,
  Download,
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

  // Atmospheric gradient scrim per time of day — crisp left fade for headline, clear vivid estate on right
  const scrimMain = isNight
    ? 'from-[#06110b]/90 via-[#091911]/58 sm:via-[#091911]/46 sm:via-[46%] to-[#06110b]/18 sm:to-transparent'
    : isEvening
      ? 'from-[#fff4ea]/92 via-[#fde0c2]/65 sm:via-[#fbd9b6]/44 sm:via-[44%] to-[#cf6332]/12 sm:to-transparent'
      : isMorning
        ? 'from-[#fffcf7]/92 via-[#fff3e2]/66 sm:via-[#ffeed6]/42 sm:via-[44%] to-[#ffd9a8]/10 sm:to-transparent'
        : 'from-[#ffffff]/92 via-[#ffffff]/68 sm:via-[#ffffff]/42 sm:via-[42%] to-transparent';

  const scrimVertical = isNight
    ? 'from-[#08150e]/85 via-transparent via-[28%] to-[#06110b]/38'
    : isEvening
      ? 'from-[#f8e6d6]/62 via-transparent via-[22%] to-transparent'
      : isMorning
        ? 'from-[#ffffff]/60 via-transparent via-[22%] to-transparent'
        : 'from-[#ffffff]/62 via-transparent via-[22%] to-transparent';

  const sectionBg = isNight ? 'bg-[#08150e]' : 'bg-[#ffffff]';

  const imgFilter = isNight
    ? 'brightness(0.76) contrast(1.1) saturate(0.98)'
    : isEvening
      ? 'brightness(0.94) contrast(1.08) saturate(1.24) sepia(0.15) hue-rotate(-6deg)'
      : isMorning
        ? 'brightness(1.0) contrast(1.06) saturate(1.14)'
        : 'brightness(1.0) contrast(1.06) saturate(1.14)';

  return (
    <section
      id="top"
      ref={sectionRef}
      className={`relative min-h-[100svh] flex flex-col justify-between overflow-hidden transition-colors duration-700 ${sectionBg}`}
    >
      {/* Parallax Background Image */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/images/editorial/hero-estate.jpg"
          alt="Tharwani Parkglen Kalyan West architectural twilight view"
          width={1344}
          height={756}
          fetchPriority="high"
          decoding="async"
          style={{ filter: imgFilter, transition: 'filter 700ms ease' }}
          className="w-full h-full object-cover object-right sm:object-center animate-kenburns"
        />
        {/* Dynamic Time-of-Day Architectural Scrim */}
        <div
          className={`absolute inset-0 bg-gradient-to-r transition-all duration-700 ${scrimMain}`}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t transition-all duration-700 ${scrimVertical}`}
        />
      </motion.div>

      {/* Subtle atmospheric light wash reflecting time of day (no milky fog over towers) */}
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
                isNight ? 'text-[#ffffff]' : 'text-[#0d2016]'
              }`}
            >
              Tharwani{' '}
              <span
                className={`italic font-semibold transition-colors duration-500 ${
                  isNight ? 'text-[#d9ebe0]' : 'text-[#1d5e39]'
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
                isNight ? 'bg-[#d9ebe0]' : 'bg-[#0d2016]'
              }`}
            />
            <p
              className={`font-serif italic text-[1.18rem] min-[400px]:text-[1.35rem] sm:text-[1.95rem] lg:text-[2.25rem] font-semibold leading-snug transition-colors duration-500 ${
                isNight ? 'text-[#d9ebe0]' : 'text-[#1d5e39]'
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
              <button
                onClick={() => onEnquire('Download Digital Brochure')}
                className={`btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-6 sm:px-7 py-3.5 sm:py-4 text-[12px] sm:text-[12.5px] font-bold uppercase tracking-[0.14em] hover:translate-y-[-2px] transition-all duration-300 cursor-pointer border ${
                  isNight
                    ? 'bg-[#ffffff] hover:bg-[#e4efe8] text-[#0d2016] border-[#d4e4da]/40 shadow-[0_8px_22px_rgba(0,0,0,0.28)]'
                    : 'bg-[#0d2016] hover:bg-[#1a4d30] text-[#ffffff] border-[#0d2016] shadow-[0_8px_22px_rgba(13,32,22,0.22)]'
                }`}
              >
                <Download className="w-4 h-4" />
                Digital Brochure
              </button>
            </MagneticWrap>

            <MagneticWrap className="w-full sm:w-auto">
              <button
                onClick={() => onEnquire('Schedule Site Visit Appointment')}
                className={`group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-6 sm:px-7 py-3.5 sm:py-4 border-2 backdrop-blur-md text-[12px] sm:text-[12.5px] font-bold uppercase tracking-[0.12em] transition-all duration-300 cursor-pointer ${
                  isNight
                    ? 'border-[#d9ebe0]/75 bg-[#0d2016]/65 text-[#ffffff] hover:bg-[#ffffff] hover:text-[#0d2016] hover:border-[#ffffff]'
                    : 'border-[#0d2016] bg-[#ffffff]/90 text-[#0d2016] hover:bg-[#0d2016] hover:text-[#ffffff] shadow-[0_6px_18px_rgba(13,32,22,0.08)]'
                }`}
              >
                <CalendarCheck
                  className={`w-4 h-4 transition-colors ${
                    isNight
                      ? 'text-[#d9ebe0] group-hover:text-[#0d2016]'
                      : 'text-[#1d5e39] group-hover:text-[#ffffff]'
                  }`}
                />
                Schedule Appointment
              </button>
            </MagneticWrap>

            <a
              href="/master-layout"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#master-layout');
              }}
              className={`inline-flex items-center justify-center sm:justify-start gap-1.5 text-[12px] sm:text-[12.5px] font-bold uppercase tracking-[0.13em] transition-colors py-1.5 px-3 rounded-full sm:ml-1 ${
                isNight
                  ? 'text-[#d9ebe0] hover:text-[#ffffff]'
                  : 'text-[#0d2016] bg-[#ffffff]/60 backdrop-blur-sm sm:bg-transparent hover:text-[#1d5e39]'
              }`}
            >
              Explore Master Plan
              <ArrowDownRight className="w-4 h-4" />
            </a>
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
              ? 'text-[#d9ebe0] bg-[#08150e]/55 border-[#d9ebe0]/30 hover:border-[#ffffff]'
              : 'text-[#0d2016] bg-[#ffffff]/80 border-[#cfe0d5] hover:text-[#1d5e39]'
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.26em] [writing-mode:vertical-rl]">
            Scroll
          </span>
          <div
            className={`w-6 h-10 rounded-full border-2 flex justify-center pt-2 ${
              isNight ? 'border-[#d9ebe0]/65' : 'border-[#0d2016]/65'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full animate-scroll-dot ${
                isNight ? 'bg-[#d9ebe0]' : 'bg-[#0d2016]'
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
                ? 'bg-[#08150e]/80 border-[#d9ebe0]/25 text-[#d9ebe0]'
                : 'bg-[#ffffff]/88 border-[#cfe0d5] text-[#0d2016]'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelectTimePref('auto')}
              title={`Auto (${TIME_THEME_META[timeTheme].label})`}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                timePref === 'auto'
                  ? isNight
                    ? 'bg-[#ffffff] text-[#0d2016]'
                    : 'bg-[#0d2016] text-[#ffffff]'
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
                        ? 'bg-[#ffffff] text-[#0d2016]'
                        : 'bg-[#0d2016] text-[#ffffff]'
                      : isCurrentAuto
                        ? isNight
                          ? 'bg-[#1a3d29] text-[#ffffff]'
                          : 'bg-[#e8f1eb] text-[#0d2016]'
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
              ? 'bg-[#08150e]/82 text-[#ffffff] divide-[#d9ebe0]/18 border-[#d9ebe0]/25 shadow-[0_24px_60px_rgba(0,0,0,0.42)]'
              : isEvening
                ? 'bg-[#fffaf4]/90 text-[#0d2016] divide-[#e4cfc0] border-[#e4cfc0] shadow-[0_20px_50px_rgba(92,46,24,0.12)]'
                : 'bg-[#ffffff]/92 text-[#0d2016] divide-[#cfe0d5] border-[#cfe0d5] shadow-[0_20px_50px_rgba(13,32,22,0.12)]'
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
                  ? 'rgba(20,48,33,0.78)'
                  : 'rgba(232,241,235,0.72)',
                y: -2,
              }}
              className={`px-4 py-4 sm:px-7 sm:py-6 flex flex-col justify-center transition-colors ${
                i % 2 === 1
                  ? isNight
                    ? 'border-l border-[#d9ebe0]/18 lg:border-l-0'
                    : isEvening
                      ? 'border-l border-[#e4cfc0] lg:border-l-0'
                      : 'border-l border-[#cfe0d5] lg:border-l-0'
                  : ''
              }`}
            >
              <div
                className={`font-serif text-[1.5rem] min-[400px]:text-[1.8rem] sm:text-[2.3rem] leading-none font-bold tabular-nums transition-colors duration-500 ${
                  isNight ? 'text-[#d9ebe0]' : 'text-[#0d2016]'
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
