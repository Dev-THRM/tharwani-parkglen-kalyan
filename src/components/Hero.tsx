import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, CalendarCheck, Download } from 'lucide-react';
import { HERO_STATS } from '../data/siteContent';
import {
  AmbientParticles,
  AnimatedCounter,
  EASE_LUXURY,
  MagneticWrap,
} from './MotionPrimitives';

interface HeroProps {
  onEnquire: (context: string) => void;
  onNavigate: (href: string) => void;
}

export function Hero({ onEnquire, onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#143021] overflow-hidden"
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
          className="w-full h-full object-cover object-center animate-kenburns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08150e]/92 via-[#0b1c13]/68 to-[#08150e]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08150e] via-transparent to-[#08150e]/55" />
      </motion.div>

      {/* Breathing ambient orbs (desktop only for crisp 60fps mobile scrolling) */}
      <div className="hidden sm:block pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#2d5a34]/35 blur-[100px] animate-orb z-[1]" />
      <div className="hidden sm:block pointer-events-none absolute bottom-20 right-10 w-[340px] h-[340px] rounded-full bg-[#dfbe78]/20 blur-[110px] animate-orb z-[1]" />

      <AmbientParticles />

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
              className="font-serif text-[2.35rem] min-[400px]:text-[2.75rem] sm:text-[4rem] lg:text-[4.85rem] leading-[1.14] font-bold text-[#f6f1e8] tracking-[-0.015em]"
            >
              Tharwani{' '}
              <span className="italic font-semibold text-[#dfbe78]">Parkglen</span>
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
              className="h-[1.5px] w-8 sm:w-12 bg-[#dfbe78] shrink-0"
            />
            <p className="font-serif italic text-[1.18rem] min-[400px]:text-[1.35rem] sm:text-[1.95rem] lg:text-[2.25rem] font-medium text-[#dfbe78] leading-snug">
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
                className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-6 sm:px-7 py-3.5 sm:py-4 bg-[#c59f56] hover:bg-[#b58f47] text-[#0d2016] border border-[#e2c68b]/35 text-[12px] sm:text-[12.5px] font-bold uppercase tracking-[0.14em] shadow-[0_8px_22px_rgba(0,0,0,0.26)] hover:translate-y-[-2px] transition-all duration-300 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Digital Brochure
              </button>
            </MagneticWrap>

            <MagneticWrap className="w-full sm:w-auto">
              <button
                onClick={() => onEnquire('Schedule Site Visit Appointment')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-6 sm:px-7 py-3.5 sm:py-4 border-2 border-[#dfbe78]/70 bg-[#0d2016]/65 backdrop-blur-md text-[#f6f1e8] text-[12px] sm:text-[12.5px] font-bold uppercase tracking-[0.12em] hover:bg-[#c59f56] hover:text-[#0d2016] hover:border-[#c59f56] transition-all duration-300 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4 text-[#dfbe78]" />
                Schedule Appointment
              </button>
            </MagneticWrap>

            <a
              href="/master-layout"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#master-layout');
              }}
              className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-[12px] sm:text-[12.5px] font-semibold uppercase tracking-[0.13em] text-[#dfbe78] hover:text-[#f6f1e8] transition-colors py-1 sm:ml-1"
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
          className="hidden lg:flex flex-col items-center gap-2 absolute right-8 bottom-8 text-[#f6f1e8]/70 hover:text-[#dfbe78] transition-colors"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.26em] [writing-mode:vertical-rl]">
            Scroll
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-[#dfbe78]/65 flex justify-center pt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#dfbe78] animate-scroll-dot" />
          </div>
        </motion.a>
      </motion.div>

      {/* Bottom Dark Emerald Glass Stats Dock */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-8 pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: EASE_LUXURY }}
          className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl bg-[#0b1b12]/74 text-[#f6f1e8] backdrop-blur-xl divide-y lg:divide-y-0 lg:divide-x divide-[#dfbe78]/18 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.38)] border border-[#dfbe78]/28"
        >
          {HERO_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.5 + i * 0.05, ease: EASE_LUXURY }}
              whileHover={{ backgroundColor: 'rgba(20,48,33,0.78)', y: -2 }}
              className={`px-4 py-4 sm:px-7 sm:py-6 flex flex-col justify-center transition-colors ${
                i % 2 === 1 ? 'border-l border-[#dfbe78]/18 lg:border-l-0' : ''
              }`}
            >
              <div className="font-serif text-[1.5rem] min-[400px]:text-[1.8rem] sm:text-[2.3rem] leading-none text-[#dfbe78] font-bold tabular-nums">
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  noComma={stat.noComma}
                />
              </div>
              <div className="mt-1.5 sm:mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[#e7dfd1]/78 font-semibold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
