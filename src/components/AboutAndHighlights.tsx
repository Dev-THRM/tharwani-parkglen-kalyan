import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Building2,
  Calendar,
  Compass,
  Grid2x2,
  Home,
  KeyRound,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Trees,
  UserCheck,
} from 'lucide-react';
import {
  BRAND,
  CONTACT_CALLOUT,
  OVERVIEW_PARAGRAPHS,
  PROJECT_HIGHLIGHTS,
  WHY_CHOOSE_POINTS,
  type HighlightItem,
} from '../data/siteContent';
import { PhilosophyScrollShowcase } from './PhilosophyScrollShowcase';
import {
  EASE_LUXURY,
  MagneticWrap,
  ParallaxImage,
  Reveal,
  RoyalCrest,
  ScrollHairline,
  SectionHeading,
  TiltCard,
} from './MotionPrimitives';

const ICON_MAP: Record<HighlightItem['icon'], React.ElementType> = {
  building: Building2,
  user: UserCheck,
  pin: MapPin,
  shield: ShieldCheck,
  calendar: Calendar,
  activity: Activity,
  key: KeyRound,
  home: Home,
  layers: Layers,
  arrowUp: ArrowUpRight,
  grid: Grid2x2,
  trees: Trees,
};

const MARQUEE_WORDS = [
  '5.19 Acres Royal Green Estate',
  '1, 2 & 3 BHK Villa Homes',
  'Tower A Fern · B Flora · C Willow · D Fauna',
  '35+ Legend Lifestyle Amenities',
  'Near Khadakpada, Kalyan West',
  'MahaRERA: PM1331012601760',
  'Possession: June 2031',
  'Metro Line 5 · 10 Mins',
];

interface AboutAndHighlightsProps {
  onEnquire: (context: string) => void;
}

export function AboutAndHighlights({ onEnquire }: AboutAndHighlightsProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScale = useTransform(timelineProgress, [0, 1], [0, 1]);

  return (
    <>
      {/* Royal Green Marquee Ticker */}
      <div className="bg-[#0d2016] border-y border-[#dfbe78]/40 py-2.5 sm:py-3.5 overflow-hidden select-none shadow-sm">
        <div className="animate-marquee flex items-center gap-6 sm:gap-10">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 sm:gap-10 shrink-0">
              <span className="text-[11.5px] sm:text-[13px] font-semibold uppercase tracking-[0.13em] sm:tracking-[0.14em] text-[#f6f1e8]">
                {item}
              </span>
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rotate-45 bg-[#dfbe78]" />
            </div>
          ))}
        </div>
      </div>

      {/* Overview & About Section (Cream White) — overflow-x-clip keeps sticky children working */}
      <section
        id="about"
        className="cream-pattern relative py-16 sm:py-24 lg:py-32 bg-[#f6f1e8] overflow-x-clip"
      >
        <RoyalCrest className="absolute -right-12 top-16 hidden md:block" />

        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Visual Composition */}
            <div className="lg:col-span-6 relative">
              <ParallaxImage
                src="/images/editorial/about-sanctuary.jpg"
                alt="Grand double-height entrance lobby at Tharwani Parkglen"
                className="aspect-[4/3] rounded-3xl shadow-[0_30px_70px_rgba(13,32,22,0.16)] border-4 border-white"
                depth={26}
              />

              {/* Floating Royal Green Accent Card */}
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.75, delay: 0.25, ease: EASE_LUXURY }}
                className="animate-float mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-6 bg-[#0d2016] text-[#f6f1e8] rounded-2xl p-5 sm:p-6 shadow-2xl border border-[#dfbe78]/45 w-full sm:max-w-xs"
              >
                <div className="flex items-center gap-2 text-[#dfbe78] text-[10.5px] uppercase tracking-[0.2em] font-bold mb-2">
                  <Compass className="w-3.5 h-3.5" />
                  Khadakpada · Kalyan West
                </div>
                <p className="font-serif text-[20px] leading-snug text-[#f6f1e8] font-semibold">
                  Crafted by <span className="italic text-[#dfbe78]">Tharwani Realty</span> for
                  timeless family living.
                </p>
                <div className="mt-4 pt-3.5 border-t border-[#f6f1e8]/15 flex items-center justify-between text-xs text-[#f6f1e8]/85 font-medium">
                  <span>Launch: Sept 2026</span>
                  <span className="text-[#dfbe78] font-bold">425 Units</span>
                </div>
              </motion.div>
            </div>

            {/* Right Verbatim Narrative */}
            <div className="lg:col-span-6 lg:pl-4">
              <SectionHeading
                eyebrow="About the Project"
                title="Tharwani Parkglen"
                italicAccent="Kalyan West"
                align="left"
              />

              <div className="mt-7 space-y-5 text-[15.2px] leading-[1.78] text-[#4e5852]">
                {OVERVIEW_PARAGRAPHS.map((para, i) => (
                  <Reveal key={i} delay={0.08 * i}>
                    <p>{para}</p>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.28}>
                <div className="mt-7 rounded-2xl border border-[#0d2016]/20 bg-white p-5 flex flex-col sm:flex-row sm:items-center gap-4 shadow-sm">
                  <p className="text-[13px] leading-[1.6] text-[#4e5852] flex-1">
                    {CONTACT_CALLOUT}
                  </p>
                  <MagneticWrap className="shrink-0">
                    <a
                      href={BRAND.phoneTel}
                      className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-[#0d2016] text-[#f6f1e8] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#143021] transition-colors shadow-md"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Call Now
                    </a>
                  </MagneticWrap>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Core Development Philosophy — Agilitas-inspired Sticky Scroll-Scrubbed Showcase */}
          <ScrollHairline className="mt-20" />
          <PhilosophyScrollShowcase />
        </div>
      </section>

      {/* Project Highlights Royal Green Band */}
      <section
        id="highlights"
        className="relative py-16 sm:py-24 lg:py-32 bg-[#0d2016] text-[#f6f1e8] overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-20 right-0 w-[460px] h-[460px] rounded-full bg-[#dfbe78]/15 blur-[120px] animate-orb" />
        <RoyalCrest light className="absolute -left-16 bottom-12 hidden md:block" />

        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <SectionHeading
              eyebrow="Key Specifications"
              title="Project"
              italicAccent="Highlights"
              subtitle="Tharwani Parkglen Kalyan is a premium residential project offering spacious apartments, modern planning, strategic location advantages, and a trusted development approach by Tharwani Realty for comfortable family living."
              align="left"
              light
            />
            <Reveal delay={0.15}>
              <MagneticWrap>
                <button
                  onClick={() => onEnquire('Request Complete Cost Sheet & Payment Plan')}
                  className="btn-sheen shrink-0 inline-flex items-center gap-2 rounded-full px-7 py-4 bg-[#c59f56] hover:bg-[#b58f47] text-[#0d2016] border border-[#e2c68b]/35 text-xs font-bold uppercase tracking-[0.14em] transition-all shadow-[0_8px_22px_rgba(0,0,0,0.22)] cursor-pointer"
                >
                  Schedule Appointment
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </MagneticWrap>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {PROJECT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 26, scale: 0.94, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.62, delay: idx * 0.045, ease: EASE_LUXURY }}
                >
                  <TiltCard
                    dark
                    className="group rounded-2xl border border-[#f6f1e8]/22 bg-[#143021]/75 backdrop-blur-sm p-4 sm:p-6 hover:border-[#dfbe78] transition-all duration-300 shadow-lg"
                  >
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#f6f1e8]/12 border border-[#dfbe78]/40 flex items-center justify-center text-[#dfbe78] group-hover:bg-[#dfbe78] group-hover:text-[#08150e] group-hover:rotate-6 transition-all duration-300 mb-3 sm:mb-4">
                      <Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5" strokeWidth={1.7} />
                    </div>
                    <div className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#f6f1e8]/72 font-semibold">
                      {item.label}
                    </div>
                    <div className="mt-1 sm:mt-1.5 font-serif text-[16px] min-[400px]:text-[18px] sm:text-[22px] leading-snug text-[#f6f1e8] font-semibold break-words">
                      {item.value}
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
          <p className="mt-6 text-[11.5px] text-[#f6f1e8]/70">
            *Project elevations across phases include high-rise configurations up to 45 storeys as
            published; verify final tower-wise approvals on MahaRERA ({BRAND.reraNumber}).
          </p>
        </div>
      </section>

      {/* Why Choose Tharwani Parkglen — Sticky Stacked Brochure Cards */}
      <section className="cream-pattern py-16 sm:py-24 lg:py-28 bg-[#fcf9f4] overflow-x-clip">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Investment & Living"
                title="Why Choose"
                italicAccent="Parkglen?"
                subtitle="Tharwani Parkglen Kalyan West presents a promising residential investment opportunity in one of the rapidly developing locations of MMR—supported by ongoing residential growth around Adharwadi, Kolivali, Wayle Nagar, and Ring Road."
                align="left"
              />
              <Reveal delay={0.2}>
                <MagneticWrap className="mt-8">
                  <button
                    onClick={() => onEnquire('Get Latest Payment Plan')}
                    className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#0d2016] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#f6f1e8] hover:bg-[#143021] shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    Request Payment Plan
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </MagneticWrap>
              </Reveal>
            </div>

            <div ref={timelineRef} className="lg:col-span-7 relative pl-7 sm:pl-10">
              {/* Background static track */}
              <div className="absolute left-2.5 sm:left-3.5 top-3 bottom-3 w-[2px] bg-[#dfd3be]" />
              {/* Scroll-drawn royal green & gold progress line */}
              <motion.div
                style={{ scaleY: lineScale, transformOrigin: '50% 0%' }}
                className="absolute left-2.5 sm:left-3.5 top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#0d2016] via-[#8b6729] to-[#0d2016]"
              />

              <div className="space-y-4 sm:space-y-6">
                {WHY_CHOOSE_POINTS.map((pt, idx) => (
                  <motion.div
                    key={pt.num}
                    style={{ top: `${110 + idx * 18}px`, zIndex: idx + 1 }}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.58, delay: 0.04, ease: EASE_LUXURY }}
                    className="lg:sticky relative rounded-2xl bg-white border border-[#dfd3be] p-5 sm:p-8 shadow-[0_16px_42px_rgba(13,32,22,0.08)] hover:border-[#c5a059] transition-colors group"
                  >
                    <motion.span
                      initial={{ scale: 0.6 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_LUXURY }}
                      className="absolute -left-[25px] sm:-left-[34px] top-7 sm:top-8 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#fcf9f4] border-[3px] border-[#0d2016] shadow-[0_0_0_4px_rgba(197,160,89,0.2)] sm:shadow-[0_0_0_5px_rgba(197,160,89,0.2)] group-hover:bg-[#dfbe78] group-hover:shadow-[0_0_0_7px_rgba(223,190,120,0.45)] transition-all"
                    />
                    <div className="flex items-start gap-3.5 sm:gap-5">
                      <span className="font-serif italic text-2xl sm:text-3xl text-[#8b6729] font-bold leading-none pt-0.5 shrink-0">
                        {pt.num}
                      </span>
                      <div className="min-w-0">
                        <h4 className="font-serif text-[19px] sm:text-[25px] text-[#0d2016] font-semibold leading-snug">
                          {pt.title}
                        </h4>
                        <p className="mt-1.5 sm:mt-2 text-[13.5px] sm:text-[14.5px] leading-[1.68] text-[#4e5852]">{pt.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
