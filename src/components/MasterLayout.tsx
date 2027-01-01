import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

  return (
    <section
      id="master-layout"
      className="cream-pattern relative py-16 sm:py-24 lg:py-32 bg-[#ffffff] overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative z-10">
        <SectionHeading
          eyebrow="Master Planning"
          title="Interactive"
          italicAccent="Master Layout"
          subtitle="Explore Towers A Fern, B Flora, C Willow & D Fauna positioned along the 45.0 m wide D.P. Road with vehicle-free podium courtyards, aquatic deck, sports arenas, and botanical mounds."
        />

        {/* Quick Hotspot Selector Pills (Single horizontal swipe strip on mobile) */}
        <Reveal delay={0.12}>
          <div className="mt-8 sm:mt-10 flex flex-nowrap overflow-x-auto no-scrollbar justify-start sm:flex-wrap sm:justify-center gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1">
            {MASTER_LAYOUT_HOTSPOTS.map((spot) => {
              const isSelected = spot.id === activeId;
              return (
                <motion.button
                  key={spot.id}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveId(spot.id)}
                  className={`relative shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-2 rounded-full text-[11.5px] sm:text-[12px] font-semibold transition-all duration-300 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#2f6f46] text-[#d5ebdd] border-[#2f6f46] shadow-md'
                      : 'bg-white text-[#4e5852] border-[#c7dfd0] hover:border-[#2f6f46]/50 hover:text-[#2f6f46]'
                  }`}
                >
                  {spot.label}
                </motion.button>
              );
            })}
          </div>
        </Reveal>

        {/* Master Layout Interactive Board */}
        <Reveal delay={0.18}>
          <div className="mt-9 relative rounded-3xl overflow-hidden border-2 border-[#2f6f46]/20 bg-white shadow-[0_30px_80px_rgba(47,111,70,0.15)]">
            <div className="relative aspect-[2/1] w-full overflow-hidden">
              <img
                src="/images/boards/master-layout.jpg"
                alt="Tharwani Parkglen Master Layout showing Tower A Fern, Tower B Flora, Tower C Willow, and Tower D Fauna"
                className="w-full h-full object-cover"
              />

            <div className="absolute inset-0 bg-[#235535]/5 pointer-events-none" />

            {/* Subtle Animated Radar Wave Behind Active Pin */}
            <motion.span
              key={`radar-${active.id}`}
              initial={{ scale: 0.4, opacity: 0.65 }}
              animate={{ scale: 2.8, opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
              style={{ left: `${active.x}%`, top: `${active.y}%` }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-[#d5ebdd] z-10"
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
                      ? 'w-6 h-6 sm:w-9 sm:h-9 bg-[#2f6f46] text-[#ffffff] ring-2 sm:ring-3 ring-[#d5ebdd]/85 scale-110 shadow-2xl'
                      : 'hotspot-pulse w-5 h-5 sm:w-7 sm:h-7 bg-[#3b8254]/92 text-[#ffffff] border-[1.5px] border-[#d5ebdd]'
                  }`}
                >
                  <span className="text-[9px] sm:text-[11px] font-bold">{idx + 1}</span>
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
                className="hidden sm:flex items-center gap-2 absolute bottom-4 left-4 z-30 rounded-full bg-[#2f6f46]/90 backdrop-blur-md border border-[#d5ebdd]/50 text-[#ffffff] px-4 py-1.5 text-[11.5px] font-semibold shadow-xl pointer-events-none"
              >
                <span className="w-2 h-2 rounded-full bg-[#d5ebdd] animate-pulse" />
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
              className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-30 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#2f6f46]/92 backdrop-blur-md text-[#ffffff] border border-[#d5ebdd]/50 px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] hover:bg-[#3b8254] transition-colors cursor-pointer shadow-lg"
            >
              <Expand className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              Full View
            </button>
          </div>

          {/* Active Hotspot Detail Strip */}
          <div className="bg-[#2f6f46] text-[#ffffff] px-6 py-5 sm:px-8 sm:py-6 border-t-2 border-[#d5ebdd]/55">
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
                  <div className="w-11 h-11 rounded-xl bg-[#ffffff]/15 border border-[#d5ebdd]/45 flex items-center justify-center text-[#d5ebdd] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#d5ebdd]">
                      {active.tag}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-[26px] text-[#ffffff] font-semibold leading-tight">
                      {active.label}
                    </h3>
                    <p className="mt-1 text-[13.5px] sm:text-[14.5px] text-[#ffffff]/85 max-w-2xl leading-relaxed">
                      {active.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0 pl-0">
                  <div className="font-serif text-lg font-bold text-[#d5ebdd] tabular-nums border border-[#d5ebdd]/35 rounded-full px-3.5 py-1 bg-[#3b8254]/60">
                    0{activeIdx + 1} <span className="text-[#ffffff]/45">/ 0{MASTER_LAYOUT_HOTSPOTS.length}</span>
                  </div>
                  <div className="hidden lg:flex items-center gap-1.5 text-xs text-[#d5ebdd] font-semibold">
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Click any pin</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
