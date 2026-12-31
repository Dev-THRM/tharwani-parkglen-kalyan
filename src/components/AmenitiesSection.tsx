import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Expand, FileImage, Sparkles } from 'lucide-react';
import { AMENITIES_LIST, CORE_FEATURES, type AmenityCategory } from '../data/siteContent';
import { EASE_LUXURY, Reveal, RoyalCrest, SectionHeading, TiltCard } from './MotionPrimitives';

const TABS: { id: AmenityCategory; label: string; count: number }[] = [
  { id: 'all', label: 'All Amenities', count: AMENITIES_LIST.length },
  {
    id: 'legend-23-35',
    label: 'Legend Signature (23–35)',
    count: AMENITIES_LIST.filter((a) => a.category === 'legend-23-35').length,
  },
  {
    id: 'legend-podium',
    label: 'Legend Podium',
    count: AMENITIES_LIST.filter((a) => a.category === 'legend-podium').length,
  },
  {
    id: 'ground-floor',
    label: 'Ground Floor',
    count: AMENITIES_LIST.filter((a) => a.category === 'ground-floor').length,
  },
];

const REFERENCE_BOARDS = [
  {
    title: 'Legend Amenities (23–35)',
    src: '/images/boards/legend-amenities-23-35.jpg',
    caption: 'Pool, Jacuzzi, Bonfire, Star Gazing, Movie Lounge & more',
  },
  {
    title: 'Legend Podium Amenities',
    src: '/images/boards/legend-amenities-podium.jpg',
    caption: 'Seating Coves, Temple, Amphi Seating, Yoga Deck, BBQ & Courts',
  },
  {
    title: 'Ground Floor Amenities',
    src: '/images/boards/ground-floor-amenities.jpg',
    caption: 'Pet Park, Swing Deck, Mounds, Waterbody & Pickleball Court',
  },
];

interface AmenitiesSectionProps {
  onOpenLightbox: (src: string, title: string) => void;
  onEnquire: (context: string) => void;
}

export function AmenitiesSection({ onOpenLightbox, onEnquire }: AmenitiesSectionProps) {
  const [activeTab, setActiveTab] = useState<AmenityCategory>('legend-23-35');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeTab === 'all'
      ? AMENITIES_LIST
      : AMENITIES_LIST.filter((a) => a.category === activeTab);

  const visibleItems = activeTab === 'all' && !showAll ? filtered.slice(0, 12) : filtered;

  return (
    <section
      id="amenities"
      className="relative py-24 sm:py-32 bg-[#0d2016] text-[#f6f1e8] overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 left-1/4 w-[480px] h-[480px] rounded-full bg-[#dfbe78]/12 blur-[130px] animate-orb" />
      <RoyalCrest light className="absolute -right-12 top-20 hidden lg:block" />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 relative z-10">
        <SectionHeading
          eyebrow="Project Amenities"
          title="Legend"
          italicAccent="Amenities"
          subtitle="Thoughtfully curated across ground-level botanical pockets, elevated podium decks, and twilight signature lounges—designed for every generation of your family in Kalyan West near Godrej Hills."
          light
        />

        {/* Animated layoutId Category Tabs */}
        <div className="mt-11 flex flex-wrap justify-center gap-2 sm:gap-2.5">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setShowAll(false);
                }}
                className={`relative px-5 py-2.5 rounded-full text-[12px] font-bold tracking-wide transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0d2016]'
                    : 'text-[#f6f1e8]/88 hover:text-[#dfbe78] border border-[#f6f1e8]/25'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="amenityTabPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#c5a059] via-[#dfbe78] to-[#b89247] shadow-lg"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {tab.label}
                  <span
                    className={`text-[10.5px] px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-[#0d2016]/12 text-[#0d2016]' : 'bg-[#f6f1e8]/15 text-[#dfbe78]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Amenity 3D Tilt Cards on Cream White Surfaces */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${showAll}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE_LUXURY }}
            className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {visibleItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24, scale: 0.95, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.038, 0.36),
                  ease: EASE_LUXURY,
                }}
              >
                <TiltCard
                  dark
                  onClick={() =>
                    onOpenLightbox(
                      item.image,
                      `${item.number ? `${item.number} · ` : ''}${item.name} (${item.categoryLabel})`
                    )
                  }
                  className="group rounded-2xl overflow-hidden bg-[#143021]/80 text-[#fcf9f4] border border-[#dfbe78]/20 hover:border-[#dfbe78]/65 transition-all duration-300 cursor-pointer flex flex-col shadow-[0_16px_38px_rgba(0,0,0,0.24)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0b1b12]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover scale-[1.1] group-hover:scale-[1.19] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08150e]/70 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity" />

                    {item.number && (
                      <span className="absolute top-3 left-3 w-8 h-8 rounded-full bg-[#0d2016]/90 border border-[#dfbe78]/70 text-[#dfbe78] text-[11px] font-bold flex items-center justify-center shadow-md backdrop-blur-sm">
                        {item.number}
                      </span>
                    )}

                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#0d2016]/75 text-[#fcf9f4] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md backdrop-blur-sm">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#dfbe78]/85 font-bold">
                      {item.categoryLabel}
                    </span>
                    <h3 className="mt-1 font-serif text-[20px] leading-snug text-[#fcf9f4] font-semibold group-hover:text-[#dfbe78] transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-[12.8px] leading-[1.6] text-[#e7dfd1]/75">
                      {item.description}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Expand Button when viewing All */}
        {activeTab === 'all' && !showAll && (
          <div className="mt-10 text-center">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowAll(true)}
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#f6f1e8] text-[#0d2016] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#dfbe78] hover:text-[#08150e] transition-colors cursor-pointer shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Show All {AMENITIES_LIST.length} Amenities
            </motion.button>
          </div>
        )}

        {/* Brochure Reference Boards Strip */}
        <Reveal delay={0.15}>
          <div className="mt-16 pt-12 border-t border-[#f6f1e8]/18">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#dfbe78] font-bold flex items-center gap-2">
                  <FileImage className="w-3.5 h-3.5" />
                  Official Visual Boards
                </p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#f6f1e8] font-semibold">
                  Inspect Complete <span className="italic text-[#dfbe78]">Amenity Sheets</span>
                </h3>
              </div>
              <button
                onClick={() => onEnquire('Download Amenities Brochure PDF')}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#dfbe78] underline underline-offset-4 hover:text-[#f6f1e8] transition-colors cursor-pointer self-start sm:self-auto"
              >
                Request Brochure PDF
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {REFERENCE_BOARDS.map((board) => (
                <motion.button
                  key={board.src}
                  type="button"
                  whileHover={{ y: -5 }}
                  onClick={() => onOpenLightbox(board.src, board.title)}
                  className="text-left group rounded-2xl overflow-hidden border border-[#dfbe78]/22 bg-[#143021]/65 text-[#fcf9f4] hover:border-[#dfbe78]/65 transition-all cursor-pointer shadow-lg"
                >
                  <div className="aspect-[2/1] overflow-hidden">
                    <img
                      src={board.src}
                      alt={board.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-serif text-lg font-semibold text-[#fcf9f4] group-hover:text-[#dfbe78] transition-colors">
                        {board.title}
                      </div>
                      <div className="text-[11.5px] text-[#e7dfd1]/70">{board.caption}</div>
                    </div>
                    <Expand className="w-4 h-4 text-[#dfbe78] shrink-0" />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 12 Core Lifestyle Features */}
        <Reveal delay={0.18}>
          <div className="mt-16 pt-12 border-t border-[#f6f1e8]/18">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#f6f1e8] text-center mb-8 font-semibold">
              Essential Community{' '}
              <span className="italic text-[#dfbe78]">Features &amp; Infrastructure</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CORE_FEATURES.map((feat, idx) => (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ delay: idx * 0.04, duration: 0.48, ease: EASE_LUXURY }}
                  whileHover={{ y: -4, borderColor: 'rgba(223,190,120,0.7)' }}
                  className="rounded-xl bg-[#143021]/70 border border-[#f6f1e8]/18 p-4 flex items-start gap-3 transition-colors group"
                >
                  <motion.span
                    whileHover={{ rotate: 12, scale: 1.15 }}
                    className="shrink-0 mt-0.5"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#dfbe78]" />
                  </motion.span>
                  <div>
                    <div className="text-[14px] font-bold text-[#f6f1e8]">{feat.title}</div>
                    <div className="text-[12.2px] leading-relaxed text-[#f6f1e8]/78 mt-0.5">
                      {feat.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
