import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { DEVELOPER_PHILOSOPHY } from '../data/siteContent';
import { EASE_LUXURY } from './MotionPrimitives';

const PILLAR_MEDIA = [
  {
    src: '/images/editorial/about-sanctuary.jpg',
    tag: 'Structural Integrity',
    caption: 'Precision-engineered architecture built for lasting generational value.',
  },
  {
    src: '/images/editorial/aerial-twilight.jpg',
    tag: 'Prime Micro-Market',
    caption: 'Positioned near Khadakpada with rapid Metro, Rail & Ring Road access.',
  },
  {
    src: '/images/editorial/interior-villa.jpg',
    tag: 'Transparent Living',
    caption: 'Thoughtfully proportioned spaces centered around modern family comfort.',
  },
];

export function PhilosophyScrollShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Update active tab smoothly as scroll crosses each chapter
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = latest < 0.36 ? 0 : latest < 0.7 ? 1 : 2;
    setActiveIdx((prev) => (prev === idx ? prev : idx));
  });

  // Agilitas "three-mvps-scroll" panel slide-up transforms (card 2 slides over card 1, card 3 over card 2)
  const panel2Y = useTransform(scrollYProgress, [0.22, 0.46], ['108%', '0%']);
  const panel3Y = useTransform(scrollYProgress, [0.58, 0.82], ['108%', '0%']);
  const panel1Scale = useTransform(scrollYProgress, [0.22, 0.46], [1, 0.94]);
  const panel2Scale = useTransform(scrollYProgress, [0.58, 0.82], [1, 0.94]);

  // Animated progress fill for each tab rail
  const bar0 = useTransform(scrollYProgress, [0, 0.33], [0, 1]);
  const bar1 = useTransform(scrollYProgress, [0.33, 0.66], [0, 1]);
  const bar2 = useTransform(scrollYProgress, [0.66, 1], [0, 1]);
  const bars = [bar0, bar1, bar2];

  const jumpToChapter = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const trackStart = rect.top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetPct = idx === 0 ? 0.05 : idx === 1 ? 0.5 : 0.92;
    window.scrollTo({ top: trackStart + scrollable * targetPct, behavior: 'smooth' });
  };

  return (
    <div className="mt-24 sm:mt-28">
      {/* Desktop Sticky Scroll-Scrubbed Track (Agilitas-inspired) */}
      <div
        ref={trackRef}
        className="hidden lg:block relative h-[280vh]"
      >
        <div className="sticky top-[88px] h-[calc(100vh-112px)] max-h-[680px] grid grid-cols-12 gap-12 items-center">
          {/* Left Sticky Tabbed Narrative */}
          <div className="col-span-5 flex flex-col justify-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-8 bg-[#0d2016]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0d2016]">
                Tharwani Realty · MMR Legacy
              </span>
            </div>

            <h3 className="font-serif text-[2.6rem] leading-[1.12] text-[#0d2016] font-semibold mb-4">
              Core Development{' '}
              <span className="italic text-[#1d5e39]">Philosophy</span>
            </h3>

            <p className="text-[14.5px] leading-[1.7] text-[#4e5852] mb-9 max-w-md">
              Scroll to explore the three architectural pillars guiding every square foot of
              Tharwani Parkglen Kalyan West.
            </p>

            <div className="space-y-4">
              {DEVELOPER_PHILOSOPHY.map((item, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    className={`w-full text-left rounded-2xl p-5 border transition-all duration-300 cursor-pointer relative overflow-hidden ${
                      isActive
                        ? 'bg-white border-[#9ab8a6]/65 shadow-[0_14px_34px_rgba(13,32,22,0.08)]'
                        : 'bg-[#f4f8f5]/60 border-[#cfe0d5]/70 hover:bg-white/90'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`font-serif text-xl font-bold tabular-nums shrink-0 mt-0.5 transition-colors ${
                          isActive ? 'text-[#1d5e39]' : 'text-[#5b635d]/55'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div
                          className={`font-serif text-[19px] font-semibold transition-colors ${
                            isActive ? 'text-[#0d2016]' : 'text-[#4e5852]'
                          }`}
                        >
                          {item.title}
                        </div>
                        <motion.div
                          initial={false}
                          animate={{
                            height: isActive ? 'auto' : 0,
                            opacity: isActive ? 1 : 0,
                            marginTop: isActive ? 8 : 0,
                          }}
                          transition={{ duration: 0.35, ease: EASE_LUXURY }}
                          className="overflow-hidden"
                        >
                          <p className="text-[13.5px] leading-[1.65] text-[#4e5852]">
                            {item.desc}
                          </p>
                        </motion.div>
                      </div>
                    </div>

                    {/* Live Scrubbed Progress Rail */}
                    <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#cfe0d5]/50">
                      <motion.div
                        style={{ scaleX: bars[idx], transformOrigin: '0% 50%' }}
                        className="h-full bg-[#0d2016]"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Sticky Layered Panel Stack (Card 2 slides over 1, Card 3 over 2) */}
          <div className="col-span-7 relative h-full min-h-[480px] rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(13,32,22,0.2)] border-2 border-[#cfe0d5] bg-[#0d2016]">
            {/* Panel 1 */}
            <motion.div
              style={{ scale: panel1Scale }}
              className="absolute inset-0 will-change-transform origin-top"
            >
              <img
                src={PILLAR_MEDIA[0].src}
                alt={DEVELOPER_PHILOSOPHY[0].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08150e]/88 via-[#08150e]/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-[#ffffff]">
                <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#d9ebe0] mb-2">
                  01 · {PILLAR_MEDIA[0].tag}
                </span>
                <h4 className="font-serif text-3xl font-semibold">
                  {DEVELOPER_PHILOSOPHY[0].title}
                </h4>
                <p className="mt-2 text-sm text-[#ffffff]/82 max-w-md">
                  {PILLAR_MEDIA[0].caption}
                </p>
              </div>
            </motion.div>

            {/* Panel 2 slides smoothly up over Panel 1 */}
            <motion.div
              style={{ y: panel2Y, scale: panel2Scale }}
              className="absolute inset-0 will-change-transform origin-top rounded-t-3xl overflow-hidden shadow-[0_-24px_60px_rgba(0,0,0,0.45)]"
            >
              <img
                src={PILLAR_MEDIA[1].src}
                alt={DEVELOPER_PHILOSOPHY[1].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08150e]/88 via-[#08150e]/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-[#ffffff]">
                <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#d9ebe0] mb-2">
                  02 · {PILLAR_MEDIA[1].tag}
                </span>
                <h4 className="font-serif text-3xl font-semibold">
                  {DEVELOPER_PHILOSOPHY[1].title}
                </h4>
                <p className="mt-2 text-sm text-[#ffffff]/82 max-w-md">
                  {PILLAR_MEDIA[1].caption}
                </p>
              </div>
            </motion.div>

            {/* Panel 3 slides smoothly up over Panel 2 */}
            <motion.div
              style={{ y: panel3Y }}
              className="absolute inset-0 will-change-transform rounded-t-3xl overflow-hidden shadow-[0_-24px_60px_rgba(0,0,0,0.45)]"
            >
              <img
                src={PILLAR_MEDIA[2].src}
                alt={DEVELOPER_PHILOSOPHY[2].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08150e]/88 via-[#08150e]/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-[#ffffff]">
                <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#d9ebe0] mb-2">
                  03 · {PILLAR_MEDIA[2].tag}
                </span>
                <h4 className="font-serif text-3xl font-semibold">
                  {DEVELOPER_PHILOSOPHY[2].title}
                </h4>
                <p className="mt-2 text-sm text-[#ffffff]/82 max-w-md">
                  {PILLAR_MEDIA[2].caption}
                </p>
              </div>
            </motion.div>

            {/* Live Chapter Indicator Top-Right */}
            <div className="absolute top-5 right-5 z-20 rounded-full bg-[#0d2016]/85 backdrop-blur-md border border-[#d9ebe0]/45 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-[#d9ebe0] tabular-nums">
              0{activeIdx + 1} / 03
            </div>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Graceful Stacked Cards */}
      <div className="lg:hidden pt-12 border-t border-[#cfe0d5]">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0d2016] mb-2">
          Tharwani Realty · MMR Legacy
        </p>
        <h3 className="font-serif text-3xl text-[#0d2016] font-semibold mb-7">
          Core Development <span className="italic text-[#1d5e39]">Philosophy</span>
        </h3>
        <div className="grid md:grid-cols-3 gap-5">
          {DEVELOPER_PHILOSOPHY.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: idx * 0.08, duration: 0.55, ease: EASE_LUXURY }}
              className="rounded-2xl overflow-hidden bg-white border border-[#cfe0d5] shadow-md"
            >
              <div className="aspect-[16/10] relative overflow-hidden">
                <img
                  src={PILLAR_MEDIA[idx].src}
                  alt={item.title}
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#0d2016]/90 text-[#d9ebe0] text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1">
                  0{idx + 1} · {PILLAR_MEDIA[idx].tag}
                </span>
              </div>
              <div className="p-5">
                <h4 className="font-serif text-xl font-semibold text-[#0d2016]">{item.title}</h4>
                <p className="mt-2 text-[13.5px] leading-[1.68] text-[#4e5852]">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
