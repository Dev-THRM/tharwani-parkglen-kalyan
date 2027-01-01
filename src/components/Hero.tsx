import { useRef } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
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

const NIGHT_STARS = [
  { left: '12%', top: '14%', size: 2, delay: '0s' },
  { left: '24%', top: '9%', size: 2.5, delay: '0.7s' },
  { left: '38%', top: '18%', size: 1.5, delay: '1.2s' },
  { left: '52%', top: '11%', size: 2, delay: '0.4s' },
  { left: '64%', top: '22%', size: 2, delay: '1.8s' },
  { left: '72%', top: '8%', size: 2.5, delay: '0.2s' },
  { left: '84%', top: '16%', size: 1.5, delay: '1.4s' },
  { left: '91%', top: '10%', size: 2, delay: '0.9s' },
  { left: '46%', top: '28%', size: 1.5, delay: '2.1s' },
  { left: '59%', top: '31%', size: 2, delay: '1.1s' },
];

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

  // Atmospheric gradient scrim per time of day (keeps Royal Green & White identity crisp)
  const scrimMain = isNight
    ? 'from-[#06110b]/94 via-[#091911]/74 to-[#06110b]/28'
    : isEvening
      ? 'from-[#fff6ee]/95 via-[#fde2c2]/68 to-[#cf6332]/30'
      : isMorning
        ? 'from-[#ffffff]/96 via-[#fff7ed]/74 to-[#fde4c4]/24'
        : 'from-[#ffffff]/96 via-[#ffffff]/78 to-[#eef6ff]/16';

  const scrimVertical = isNight
    ? 'from-[#08150e] via-transparent to-[#06110b]/60'
    : isEvening
      ? 'from-[#f9ece1]/95 via-transparent to-[#fff4ea]/55'
      : isMorning
        ? 'from-[#ffffff]/96 via-transparent to-[#fffaf3]/62'
        : 'from-[#ffffff] via-transparent to-[#ffffff]/65';

  const sectionBg = isNight ? 'bg-[#08150e]' : 'bg-[#ffffff]';

  const imgFilter = isNight
    ? 'brightness(0.72) contrast(1.08) saturate(0.92)'
    : isEvening
      ? 'brightness(0.96) saturate(1.18) sepia(0.18) hue-rotate(-8deg)'
      : isMorning
        ? 'brightness(1.06) saturate(1.06) contrast(0.98)'
        : 'brightness(1.1) contrast(1.02) saturate(1.04)';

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

      {/* Celestial Sky Layer: Morning Sun / Bright Day Sun / Sunset / Crescent Moon & Stars */}
      <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        <AnimatePresence mode="wait">
          {timeTheme === 'morning' && (
            <motion.div
              key="celestial-morning"
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.85, ease: EASE_LUXURY }}
              className="absolute right-[8%] sm:right-[14%] top-[22%] sm:top-[20%]"
            >
              <div className="w-44 h-44 sm:w-72 sm:h-72 rounded-full bg-radial from-[#ffdfa6]/80 via-[#ffc67a]/35 to-transparent blur-[14px]" />
              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gradient-to-b from-[#fff7dc] to-[#ffd28a] shadow-[0_0_55px_rgba(255,201,115,0.75)] absolute inset-0 m-auto" />
            </motion.div>
          )}

          {timeTheme === 'day' && (
            <motion.div
              key="celestial-day"
              initial={{ opacity: 0, y: -20, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.85, ease: EASE_LUXURY }}
              className="absolute right-[6%] sm:right-[12%] top-[12%] sm:top-[11%]"
            >
              <div className="w-48 h-48 sm:w-80 sm:h-80 rounded-full bg-radial from-[#ffffff]/90 via-[#fff2b8]/45 to-transparent blur-[16px]" />
              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gradient-to-b from-[#ffffff] to-[#ffe699] shadow-[0_0_65px_rgba(255,235,160,0.9)] absolute inset-0 m-auto" />
            </motion.div>
          )}

          {timeTheme === 'evening' && (
            <motion.div
              key="celestial-evening"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 36 }}
              transition={{ duration: 0.85, ease: EASE_LUXURY }}
              className="absolute right-[8%] sm:right-[18%] top-[30%] sm:top-[28%]"
            >
              <div className="w-52 h-52 sm:w-80 sm:h-80 rounded-full bg-radial from-[#ff9f5a]/72 via-[#e25d36]/34 to-transparent blur-[18px]" />
              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gradient-to-b from-[#ffd48a] via-[#ff8b47] to-[#d94b2b] shadow-[0_0_65px_rgba(235,105,52,0.75)] absolute inset-0 m-auto" />
            </motion.div>
          )}

          {timeTheme === 'night' && (
            <motion.div
              key="celestial-night"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: EASE_LUXURY }}
              className="absolute inset-0"
            >
              {/* Soft crescent moon */}
              <div className="absolute right-[8%] sm:right-[14%] top-[15%] sm:top-[14%]">
                <div className="w-32 h-32 sm:w-52 sm:h-52 rounded-full bg-radial from-[#dceee2]/30 via-[#9ec4ad]/10 to-transparent blur-[14px]" />
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-[#eff7f2] shadow-[0_0_40px_rgba(220,238,226,0.6)] absolute inset-0 m-auto overflow-hidden">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#091810] absolute -top-2 -right-3" />
                </div>
              </div>
              {/* Subtle twinkling stars */}
              {NIGHT_STARS.map((st, idx) => (
                <span
                  key={idx}
                  style={{
                    left: st.left,
                    top: st.top,
                    width: st.size,
                    height: st.size,
                    animationDelay: st.delay,
                  }}
                  className="hidden sm:block absolute rounded-full bg-[#eaf6ef] animate-twinkle"
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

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
              className={`inline-flex items-center justify-center sm:justify-start gap-1.5 text-[12px] sm:text-[12.5px] font-bold uppercase tracking-[0.13em] transition-colors py-1 sm:ml-1 ${
                isNight
                  ? 'text-[#d9ebe0] hover:text-[#ffffff]'
                  : 'text-[#0d2016] hover:text-[#1d5e39]'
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
          className={`hidden lg:flex flex-col items-center gap-2 absolute right-8 bottom-12 transition-colors ${
            isNight
              ? 'text-[#ffffff]/70 hover:text-[#d9ebe0]'
              : 'text-[#0d2016]/75 hover:text-[#1d5e39]'
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.26em] [writing-mode:vertical-rl]">
            Scroll
          </span>
          <div
            className={`w-6 h-10 rounded-full border-2 backdrop-blur-sm flex justify-center pt-2 ${
              isNight
                ? 'border-[#d9ebe0]/60 bg-[#0d2016]/40'
                : 'border-[#0d2016]/60 bg-white/70'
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
