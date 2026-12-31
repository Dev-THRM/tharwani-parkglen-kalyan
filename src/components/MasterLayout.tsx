import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Expand, MapPin, Navigation } from 'lucide-react';
import { MASTER_LAYOUT_HOTSPOTS } from '../data/siteContent';
import { EASE_LUXURY, Reveal, SectionHeading } from './MotionPrimitives';

interface MasterLayoutProps {
  onOpenLightbox: (src: string, title: string) => void;
}

export function MasterLayout({ onOpenLightbox }: MasterLayoutProps) {
  const [activeId, setActiveId] = useState(MASTER_LAYOUT_HOTSPOTS[0].id);
  const activeIdx = Math.max(
    0,
    MASTER_LAYOUT_HOTSPOTS.findIndex((h) => h.id === activeId)
  );
  const active = MASTER_LAYOUT_HOTSPOTS[activeIdx];

  const boardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: boardRef,
    offset: ['start end', 'center center'],
  });
  const boardScale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  return (
    <section
      id="master-layout"
      className="cream-pattern relative py-24 sm:py-32 bg-[#f6f1e8] overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 relative z-10">
        <SectionHeading
          eyebrow="Master Planning"
          title="Interactive"
          italicAccent="Master Layout"
          subtitle="Explore Towers A Fern, B Flora, C Willow & D Fauna positioned along the 45.0 m wide D.P. Road with vehicle-free podium courtyards, aquatic deck, sports arenas, and botanical mounds."
        />

        {/* Quick Hotspot Selector Pills */}
        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {MASTER_LAYOUT_HOTSPOTS.map((spot) => {
              const isSelected = spot.id === activeId;
              return (
                <motion.button
                  key={spot.id}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveId(spot.id)}
                  className={`relative px-4 py-2 rounded-full text-[12px] font-semibold transition-all duration-300 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0d2016] text-[#dfbe78] border-[#0d2016] shadow-md'
                      : 'bg-white text-[#4e5852] border-[#dfd3be] hover:border-[#0d2016]/50 hover:text-[#0d2016]'
                  }`}
                >
                  {spot.label}
                </motion.button>
              );
            })}
          </div>
        </Reveal>

        {/* Scroll-Scaled Master Layout Interactive Board */}
        <motion.div
          ref={boardRef}
          style={{ scale: boardScale }}
          className="mt-9 relative rounded-3xl overflow-hidden border-2 border-[#0d2016]/20 bg-white shadow-[0_30px_80px_rgba(13,32,22,0.15)] will-change-transform"
        >
          <div className="relative aspect-[2/1] w-full">
            <img
              src="/images/boards/master-layout.jpg"
              alt="Tharwani Parkglen Master Layout showing Tower A Fern, Tower B Flora, Tower C Willow, and Tower D Fauna"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-[#08150e]/5 pointer-events-none" />

            {/* Subtle Animated Radar Wave Behind Active Pin */}
            <motion.span
              key={`radar-${active.id}`}
              initial={{ scale: 0.4, opacity: 0.65 }}
              animate={{ scale: 2.8, opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
              style={{ left: `${active.x}%`, top: `${active.y}%` }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-[#dfbe78] z-10"
            />

            {/* Animated Hotspot Pins */}
            {MASTER_LAYOUT_HOTSPOTS.map((spot, idx) => {
              const isSelected = spot.id === activeId;
              return (
                <motion.button
                  key={spot.id}
                  type="button"
                  whileHover={{ scale: 1.18 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setActiveId(spot.id)}
                  onMouseEnter={() => setActiveId(spot.id)}
                  aria-label={spot.label}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center rounded-full transition-colors duration-300 cursor-pointer ${
                    isSelected
                      ? 'w-8 h-8 sm:w-9 sm:h-9 bg-[#0d2016] text-[#f6f1e8] ring-3 ring-[#dfbe78]/85 scale-110 shadow-2xl'
                      : 'hotspot-pulse w-6 h-6 sm:w-7 sm:h-7 bg-[#143021]/92 text-[#f6f1e8] border-[1.5px] border-[#dfbe78]'
                  }`}
                >
                  <span className="text-[10px] sm:text-[11px] font-bold">{idx + 1}</span>
                </motion.button>
              );
            })}

            {/* Live Floating Tooltip above active non-tower pins */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`tip-${active.id}`}
                initial={{ opacity: 0, y: 8, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.94 }}
                transition={{ duration: 0.25, ease: EASE_LUXURY }}
                className="hidden sm:flex items-center gap-2 absolute bottom-4 left-4 z-30 rounded-full bg-[#0d2016]/90 backdrop-blur-md border border-[#dfbe78]/50 text-[#f6f1e8] px-4 py-1.5 text-[11.5px] font-semibold shadow-xl pointer-events-none"
              >
                <span className="w-2 h-2 rounded-full bg-[#dfbe78] animate-pulse" />
                <span>{active.label}</span>
              </motion.div>
            </AnimatePresence>

            {/* Expand Fullscreen Button */}
            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  '/images/boards/master-layout.jpg',
                  'Tharwani Parkglen — Master Layout Plan'
                )
              }
              className="absolute top-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#0d2016]/92 backdrop-blur-md text-[#f6f1e8] border border-[#dfbe78]/50 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] hover:bg-[#143021] transition-colors cursor-pointer shadow-lg"
            >
              <Expand className="w-3.5 h-3.5" />
              Full View
            </button>
          </div>

          {/* Active Hotspot Detail Strip */}
          <div className="bg-[#0d2016] text-[#f6f1e8] px-6 py-5 sm:px-8 sm:py-6 border-t-2 border-[#dfbe78]/55">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: EASE_LUXURY }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#f6f1e8]/15 border border-[#dfbe78]/45 flex items-center justify-center text-[#dfbe78] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#dfbe78]">
                      {active.tag}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-[26px] text-[#f6f1e8] font-semibold leading-tight">
                      {active.label}
                    </h3>
                    <p className="mt-1 text-[13.5px] sm:text-[14.5px] text-[#f6f1e8]/85 max-w-2xl leading-relaxed">
                      {active.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0 pl-15 md:pl-0">
                  <div className="font-serif text-lg font-bold text-[#dfbe78] tabular-nums border border-[#dfbe78]/35 rounded-full px-3.5 py-1 bg-[#143021]/60">
                    0{activeIdx + 1} <span className="text-[#f6f1e8]/45">/ 0{MASTER_LAYOUT_HOTSPOTS.length}</span>
                  </div>
                  <div className="hidden lg:flex items-center gap-1.5 text-xs text-[#dfbe78] font-semibold">
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Click any pin</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
