import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Compass, Phone } from 'lucide-react';
import {
  BRAND,
  CONTACT_CALLOUT,
  OVERVIEW_PARAGRAPHS,
  WHY_CHOOSE_POINTS,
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
} from './MotionPrimitives';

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

const STACK_TOP_CLASSES = [
  'lg:top-[110px]',
  'lg:top-[128px]',
  'lg:top-[146px]',
  'lg:top-[164px]',
  'lg:top-[182px]',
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
      <div className="bg-[#2f6f46] border-y border-[#d5ebdd]/40 py-2.5 sm:py-3.5 overflow-hidden select-none shadow-sm">
        <div className="animate-marquee flex items-center gap-6 sm:gap-10">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 sm:gap-10 shrink-0">
              <span className="text-[11.5px] sm:text-[13px] font-semibold uppercase tracking-[0.13em] sm:tracking-[0.14em] text-[#ffffff]">
                {item}
              </span>
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rotate-45 bg-[#d5ebdd]" />
            </div>
          ))}
        </div>
      </div>

      {/* Overview & About Section (Cream White) — overflow-x-clip keeps sticky children working */}
      <section
        id="about"
        className="cream-pattern relative py-16 sm:py-24 lg:py-32 bg-[#f7faf7] overflow-x-clip"
      >
        <RoyalCrest className="absolute -right-12 top-16 hidden md:block" />

        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Visual Composition */}
            <div className="lg:col-span-6 relative">
              <ParallaxImage
                src="/images/project/real-pool-cabana.jpg"
                alt="Podium swimming pool deck, cabana and putting green at Tharwani Parkglen"
                className="aspect-[16/10] rounded-3xl shadow-[0_30px_70px_rgba(47,111,70,0.16)] border-4 border-white"
                depth={26}
              />

              {/* Floating Royal Green Accent Card */}
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.75, delay: 0.25, ease: EASE_LUXURY }}
                className="animate-float mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-6 bg-[#2f6f46] text-[#ffffff] rounded-2xl p-5 sm:p-6 shadow-2xl border border-[#d5ebdd]/45 w-full sm:max-w-xs"
              >
                <div className="flex items-center gap-2 text-[#d5ebdd] text-[10.5px] uppercase tracking-[0.2em] font-bold mb-2">
                  <Compass className="w-3.5 h-3.5" />
                  Khadakpada · Kalyan West
                </div>
                <p className="font-serif text-[20px] leading-snug text-[#ffffff] font-semibold">
                  Crafted by <span className="italic text-[#d5ebdd]">Tharwani Realty</span> for
                  timeless family living.
                </p>
                <div className="mt-4 pt-3.5 border-t border-[#ffffff]/15 flex items-center justify-between text-xs text-[#ffffff]/85 font-medium">
                  <span>Launch: Sept 2026</span>
                  <span className="text-[#d5ebdd] font-bold">425 Units</span>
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
                <div className="mt-7 rounded-2xl border border-[#2f6f46]/20 bg-white p-5 flex flex-col sm:flex-row sm:items-center gap-4 shadow-sm">
                  <p className="text-[13px] leading-[1.6] text-[#4e5852] flex-1">
                    {CONTACT_CALLOUT}
                  </p>
                  <MagneticWrap className="shrink-0">
                    <a
                      href={BRAND.phoneTel}
                      className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-[#2f6f46] text-[#ffffff] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#3b8254] transition-colors shadow-md"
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

      {/* Why Choose Tharwani Parkglen — Sticky Stacked Brochure Cards (Desktop only; normal vertical timeline on mobile) */}
      <section className="cream-pattern py-16 sm:py-24 lg:py-28 bg-[#eef4ef] overflow-x-clip">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Investment & Living"
                title="Why Choose"
                italicAccent="Parkglen?"
                subtitle="Tharwani Parkglen Kalyan West presents a promising residential investment opportunity in one of the rapidly developing locations of MMR—supported by ongoing residential growth around Adharwadi, Kolivali, Wayle Nagar, and Ring Road."
                align="left"
              />
              <Reveal delay={0.2}>
                <MagneticWrap className="mt-7 sm:mt-8 w-full sm:w-auto">
                  <button
                    onClick={() => onEnquire('Get Latest Payment Plan')}
                    className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#2f6f46] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#ffffff] hover:bg-[#3b8254] shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    Request Payment Plan
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </MagneticWrap>
              </Reveal>
            </div>

            <div ref={timelineRef} className="lg:col-span-7 relative pl-7 sm:pl-10">
              {/* Background static track */}
              <div className="absolute left-2.5 sm:left-3.5 top-3 bottom-3 w-[2px] bg-[#c7dfd0]" />
              {/* Scroll-drawn royal green & gold progress line */}
              <motion.div
                style={{ scaleY: lineScale, transformOrigin: '50% 0%' }}
                className="absolute left-2.5 sm:left-3.5 top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#2f6f46] via-[#327a4d] to-[#2f6f46]"
              />

              <div className="space-y-4 sm:space-y-6">
                {WHY_CHOOSE_POINTS.map((pt, idx) => (
                  <motion.div
                    key={pt.num}
                    style={{ zIndex: idx + 1 }}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.5, delay: 0.04, ease: EASE_LUXURY }}
                    className={`relative lg:sticky ${
                      STACK_TOP_CLASSES[idx] ?? 'lg:top-[182px]'
                    } rounded-2xl bg-white border border-[#c7dfd0] p-5 sm:p-8 shadow-[0_12px_32px_rgba(47,111,70,0.08)] hover:border-[#8ab398] transition-colors group`}
                  >
                    <motion.span
                      initial={{ scale: 0.6 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_LUXURY }}
                      className="absolute -left-[25px] sm:-left-[34px] top-7 sm:top-8 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#f3f8f4] border-[3px] border-[#2f6f46] shadow-[0_0_0_4px_rgba(47,111,70,0.14)] sm:shadow-[0_0_0_5px_rgba(47,111,70,0.14)] group-hover:bg-[#d5ebdd] group-hover:shadow-[0_0_0_7px_rgba(217,235,224,0.42)] transition-all"
                    />
                    <div className="flex items-start gap-3.5 sm:gap-5">
                      <span className="font-serif italic text-2xl sm:text-3xl text-[#327a4d] font-bold leading-none pt-0.5 shrink-0">
                        {pt.num}
                      </span>
                      <div className="min-w-0">
                        <h4 className="font-serif text-[19px] sm:text-[25px] text-[#2f6f46] font-semibold leading-snug">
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
