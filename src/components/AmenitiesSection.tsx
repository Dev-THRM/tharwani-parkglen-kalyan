import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Expand, FileImage, Sparkles } from 'lucide-react';
import { AMENITIES_LIST, CORE_FEATURES, type AmenityCategory } from '../data/siteContent';
import { EASE_LUXURY, Reveal, RoyalCrest, TiltCard } from './MotionPrimitives';

const TABS: { id: AmenityCategory; label: string; count: number }[] = [
  { id: 'all', label: 'All Amenities', count: AMENITIES_LIST.length },
  {
    id: 'legend-23-35',
    label: 'Legend Signature (24–35)',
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

const REAL_PODIUM_RENDERS = [
  {
    title: 'Pool Deck, Cabana & Putting Green',
    src: '/images/project/real-pool-cabana.jpg',
    tag: 'Podium View',
  },
  {
    title: 'Multi-Sport Box Court & BBQ Lounge',
    src: '/images/project/real-sports-court.jpg',
    tag: 'Sports Arena',
  },
  {
    title: 'Pet Park & Pickleball Court',
    src: '/images/project/real-pet-pickleball.jpg',
    tag: 'Ground Level',
  },
  {
    title: 'Grand Arrival Drop-Off & Fountain',
    src: '/images/project/real-dropoff-fountain.jpg',
    tag: 'Arrival Plaza',
  },
  {
    title: 'Podium Lawn, Yoga Deck & Temple',
    src: '/images/project/real-podium-temple.jpg',
    tag: 'Podium Greens',
  },
  {
    title: 'Dedicated Kids Play Courtyard',
    src: '/images/project/real-kids-play.jpg',
    tag: 'Family Zone',
  },
  {
    title: 'Twilight Plaza & Hammock Court',
    src: '/images/project/real-twilight-plaza.jpg',
    tag: 'Evening Lounge',
  },
  {
    title: 'Waterfront Nature Elevation',
    src: '/images/project/real-elevation-7.jpg',
    tag: 'Estate View',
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
    caption: 'Pet Park, Swing Deck, Waterbody & Pickleball Court',
  },
];

interface AmenitiesSectionProps {
  onOpenLightbox: (src: string, title: string) => void;
  onEnquire: (context: string) => void;
}

export function AmenitiesSection({ onOpenLightbox, onEnquire }: AmenitiesSectionProps) {
  const [activeTab, setActiveTab] = useState<AmenityCategory>('all');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeTab === 'all'
      ? AMENITIES_LIST
      : AMENITIES_LIST.filter((a) => a.category === activeTab);

  const visibleItems = activeTab === 'all' && !showAll ? filtered.slice(0, 8) : filtered;

  return (
    <section
      id="amenities"
      className="relative py-16 sm:py-24 bg-[#2f6f46] text-[#ffffff] overflow-hidden"
    >
      <div className="hidden sm:block pointer-events-none absolute top-0 left-1/4 w-[480px] h-[480px] rounded-full bg-[#d5ebdd]/12 blur-[130px] animate-orb" />
      <RoyalCrest light className="absolute -right-12 top-20 hidden lg:block" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative z-10">
        {/* Animated layoutId Category Tabs inside sleek recessed pill track — Single swipeable row on mobile */}
        <div className="flex justify-start sm:justify-center -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="inline-flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-1 sm:gap-1.5 rounded-full bg-[#235535]/55 border border-white/18 p-1.5 backdrop-blur-md max-w-full">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setShowAll(false);
                  }}
                  className={`relative shrink-0 whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-full text-[11.5px] sm:text-[12px] font-bold tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#2f6f46]'
                      : 'text-[#ffffff]/88 hover:text-[#d5ebdd]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="amenityTabPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#ffffff]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {tab.label}
                    <span
                      className={`text-[10.5px] px-1.5 py-0.5 rounded-full tabular-nums ${
                        isActive ? 'bg-[#e6f2ea] text-[#2f6f46]' : 'bg-[#ffffff]/15 text-[#d5ebdd]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Amenity 3D Tilt Cards — Clean White Editorial Surfaces */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${showAll}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE_LUXURY }}
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {visibleItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.03, 0.24),
                  ease: EASE_LUXURY,
                }}
              >
                <TiltCard
                  onClick={() =>
                    onOpenLightbox(
                      item.image,
                      `${item.number ? `${item.number} · ` : ''}${item.name} (${item.categoryLabel})`
                    )
                  }
                  className="group rounded-2xl overflow-hidden bg-white text-[#1b221e] border border-white/95 hover:border-[#c6dacb] transition-all duration-300 cursor-pointer flex flex-col h-full shadow-[0_14px_34px_rgba(29,71,44,0.2)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#eef4ef]">
                    <img
                      src={item.image}
                      alt={item.name}
                      width={400}
                      height={250}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover scale-[1.08] group-hover:scale-[1.14] transition-transform duration-700 ease-out"
                    />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/92 text-[#2f6f46] flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col bg-white">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#327a4d] font-bold">
                        {item.categoryLabel}
                      </span>
                      {item.number && (
                        <span className="inline-flex items-center justify-center rounded-md bg-[#e6f2ea] text-[#2f6f46] text-[10.5px] font-bold px-2 py-0.5 tabular-nums">
                          {item.number}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-serif text-[19px] leading-snug text-[#1b221e] font-bold group-hover:text-[#2f6f46] transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-[12.8px] leading-[1.6] text-[#4e5852]">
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
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowAll(true)}
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#ffffff] text-[#2f6f46] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#e6f2ea] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Show All {AMENITIES_LIST.length} Amenities
            </motion.button>
          </div>
        )}

        {/* Real Project Renders Showcase — Equal Symmetric Crisp White Gallery Cards */}
        <Reveal delay={0.12}>
          <div className="mt-16 pt-12 border-t border-[#ffffff]/18">
            <div className="mb-7">
              <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#d5ebdd] font-bold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                Actual Architectural Renders
              </p>
              <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#ffffff] font-semibold">
                Podium &amp; <span className="italic text-[#d5ebdd]">Estate Views</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {REAL_PODIUM_RENDERS.map((render) => (
                <motion.button
                  key={render.src}
                  type="button"
                  whileHover={{ y: -4 }}
                  onClick={() => onOpenLightbox(render.src, render.title)}
                  className="group flex flex-col w-full text-left rounded-2xl overflow-hidden bg-white text-[#1b221e] border border-white/95 hover:border-[#c6dacb] transition-all cursor-pointer shadow-[0_14px_34px_rgba(29,71,44,0.2)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#eef4ef]">
                    <img
                      src={render.src}
                      alt={render.title}
                      width={1280}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/92 text-[#2f6f46] flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="p-3.5 sm:p-4 flex items-center justify-between gap-2.5 flex-1 bg-white">
                    <div className="min-w-0">
                      <div className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#327a4d]">
                        {render.tag}
                      </div>
                      <div className="mt-0.5 font-serif text-[15px] font-bold text-[#1b221e] group-hover:text-[#2f6f46] transition-colors leading-snug">
                        {render.title}
                      </div>
                    </div>
                    <Expand className="w-3.5 h-3.5 text-[#327a4d]/70 shrink-0 group-hover:text-[#2f6f46] transition-colors" />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Brochure Reference Boards Strip */}
        <Reveal delay={0.15}>
          <div className="mt-16 pt-12 border-t border-[#ffffff]/18">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#d5ebdd] font-bold flex items-center gap-2">
                  <FileImage className="w-3.5 h-3.5" />
                  Official Visual Boards
                </p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#ffffff] font-semibold">
                  Inspect Complete <span className="italic text-[#d5ebdd]">Amenity Sheets</span>
                </h3>
              </div>
              <button
                onClick={() => onEnquire('Download Amenities Brochure PDF')}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#d5ebdd] underline underline-offset-4 hover:text-[#ffffff] transition-colors cursor-pointer self-start sm:self-auto"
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
                  className="w-full text-left group rounded-2xl overflow-hidden border border-white/90 bg-white text-[#1b221e] hover:border-[#c7dfd0] transition-all cursor-pointer shadow-[0_14px_34px_rgba(35,85,53,0.22)]"
                >
                  <div className="aspect-[2/1] overflow-hidden">
                    <img
                      src={board.src}
                      alt={board.title}
                      width={1600}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-serif text-lg font-semibold text-[#1b221e] group-hover:text-[#2f6f46] transition-colors">
                        {board.title}
                      </div>
                      <div className="text-[11.5px] text-[#4e5852]">{board.caption}</div>
                    </div>
                    <Expand className="w-4 h-4 text-[#2f6f46] shrink-0" />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 12 Core Lifestyle Features */}
        <Reveal delay={0.18}>
          <div className="mt-16 pt-12 border-t border-[#ffffff]/18">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#ffffff] text-center mb-8 font-semibold">
              Essential Community{' '}
              <span className="italic text-[#d5ebdd]">Features &amp; Infrastructure</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CORE_FEATURES.map((feat, idx) => (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ delay: idx * 0.04, duration: 0.48, ease: EASE_LUXURY }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl bg-white border border-white/95 p-4 flex items-start gap-3.5 transition-all shadow-[0_10px_26px_rgba(29,71,44,0.18)] group"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#e6f2ea] border border-[#c6dacb] flex items-center justify-center shrink-0 group-hover:bg-[#2f6f46] group-hover:text-white transition-colors text-[#2f6f46]">
                    <CheckCircle2 className="w-4.5 h-4.5" strokeWidth={1.9} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-bold text-[#1b221e] leading-snug">{feat.title}</div>
                    <div className="text-[12.2px] leading-relaxed text-[#4e5852] mt-0.5">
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
