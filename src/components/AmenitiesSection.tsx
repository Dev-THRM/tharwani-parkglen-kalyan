import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Expand, ExternalLink, FileImage, Sparkles } from 'lucide-react';
import { AMENITIES_LIST, CORE_FEATURES, type AmenityCategory } from '../data/siteContent';
import { EASE_LUXURY, Reveal, RoyalCrest, TiltCard } from './MotionPrimitives';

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
  const [activeTab, setActiveTab] = useState<AmenityCategory>('all');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeTab === 'all'
      ? AMENITIES_LIST
      : AMENITIES_LIST.filter((a) => a.category === activeTab);

  const visibleItems = activeTab === 'all' && !showAll ? filtered.slice(0, 12) : filtered;

  return (
    <section
      id="amenities"
      className="relative py-16 sm:py-24 bg-[#143d25] text-[#ffffff] overflow-hidden"
    >
      <div className="hidden sm:block pointer-events-none absolute top-0 left-1/4 w-[480px] h-[480px] rounded-full bg-[#d5ebdd]/12 blur-[130px] animate-orb" />
      <RoyalCrest light className="absolute -right-12 top-20 hidden lg:block" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative z-10">
        {/* Animated layoutId Category Tabs — Single swipeable row on mobile */}
        <div className="flex flex-nowrap overflow-x-auto no-scrollbar justify-start sm:flex-wrap sm:justify-center gap-2 sm:gap-2.5 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1">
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
                    ? 'text-[#143d25]'
                    : 'text-[#ffffff]/88 hover:text-[#d5ebdd] border border-[#ffffff]/25'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="amenityTabPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#ffffff] border border-[#d4e4da]/35"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {tab.label}
                  <span
                    className={`text-[10.5px] px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-[#143d25]/12 text-[#143d25]' : 'bg-[#ffffff]/15 text-[#d5ebdd]'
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
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.03, 0.28),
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
                  className="group rounded-2xl overflow-hidden bg-[#1b4f31]/80 text-[#f3f8f4] border border-[#d5ebdd]/20 hover:border-[#d5ebdd]/65 transition-all duration-300 cursor-pointer flex flex-col shadow-[0_16px_38px_rgba(0,0,0,0.24)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#113420]">
                    <img
                      src={item.image}
                      alt={item.name}
                      width={400}
                      height={250}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover scale-[1.1] group-hover:scale-[1.19] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e2b1a]/70 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity" />

                    {item.number && (
                      <span className="absolute top-3 left-3 w-8 h-8 rounded-full bg-[#143d25]/90 border border-[#d5ebdd]/70 text-[#d5ebdd] text-[11px] font-bold flex items-center justify-center shadow-md backdrop-blur-sm">
                        {item.number}
                      </span>
                    )}

                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#143d25]/75 text-[#f3f8f4] flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-md backdrop-blur-sm">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#d5ebdd]/85 font-bold">
                      {item.categoryLabel}
                    </span>
                    <h3 className="mt-1 font-serif text-[20px] leading-snug text-[#f3f8f4] font-semibold group-hover:text-[#d5ebdd] transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-[12.8px] leading-[1.6] text-[#dce8e0]/75">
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
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#ffffff] text-[#143d25] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#d5ebdd] hover:text-[#0e2b1a] transition-colors cursor-pointer shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Show All {AMENITIES_LIST.length} Amenities
            </motion.button>
          </div>
        )}

        {/* Real Project Renders Showcase — All 7 Uploaded Podium Views */}
        <Reveal delay={0.12}>
          <div className="mt-16 pt-12 border-t border-[#ffffff]/18">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#d5ebdd] font-bold flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Actual Architectural Renders
                </p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#ffffff] font-semibold">
                  Podium &amp; <span className="italic text-[#d5ebdd]">Estate Views</span>
                </h3>
              </div>
              <a
                href="https://drive.google.com/drive/folders/1HYTBBthwMN65HQBMJBD41q9muEQzOddr"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.13em] text-[#d5ebdd] hover:text-[#ffffff] transition-colors self-start sm:self-auto"
              >
                Open Full Drive Gallery
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {REAL_PODIUM_RENDERS.map((render, idx) => (
                <motion.button
                  key={render.src}
                  type="button"
                  whileHover={{ y: -4 }}
                  onClick={() => onOpenLightbox(render.src, render.title)}
                  className={`group text-left rounded-2xl overflow-hidden border border-[#d5ebdd]/22 bg-[#1b4f31]/70 hover:border-[#d5ebdd]/65 transition-all cursor-pointer shadow-lg ${
                    idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      idx === 0 ? 'aspect-[16/9] lg:aspect-[2/1]' : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={render.src}
                      alt={render.title}
                      width={1280}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e2b1a]/80 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-[#143d25]/88 backdrop-blur-sm border border-[#d5ebdd]/40 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#d5ebdd]">
                      {render.tag}
                    </span>
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#143d25]/75 text-[#ffffff] flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                    <div className="absolute bottom-3 left-4 right-4 font-serif text-base sm:text-lg font-semibold text-[#ffffff]">
                      {render.title}
                    </div>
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
                  className="w-full text-left group rounded-2xl overflow-hidden border border-[#d5ebdd]/22 bg-[#1b4f31]/65 text-[#f3f8f4] hover:border-[#d5ebdd]/65 transition-all cursor-pointer shadow-lg"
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
                      <div className="font-serif text-lg font-semibold text-[#f3f8f4] group-hover:text-[#d5ebdd] transition-colors">
                        {board.title}
                      </div>
                      <div className="text-[11.5px] text-[#dce8e0]/70">{board.caption}</div>
                    </div>
                    <Expand className="w-4 h-4 text-[#d5ebdd] shrink-0" />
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
                  whileHover={{ y: -4, borderColor: 'rgba(217,235,224,0.65)' }}
                  className="rounded-xl bg-[#1b4f31]/70 border border-[#ffffff]/18 p-4 flex items-start gap-3 transition-colors group"
                >
                  <motion.span
                    whileHover={{ rotate: 12, scale: 1.15 }}
                    className="shrink-0 mt-0.5"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#d5ebdd]" />
                  </motion.span>
                  <div>
                    <div className="text-[14px] font-bold text-[#ffffff]">{feat.title}</div>
                    <div className="text-[12.2px] leading-relaxed text-[#ffffff]/78 mt-0.5">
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
