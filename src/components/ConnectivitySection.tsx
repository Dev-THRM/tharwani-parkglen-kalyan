import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  ExternalLink,
  GraduationCap,
  MapPin,
  Plane,
  TrainFront,
} from 'lucide-react';
import { BRAND, CONNECTIVITY_CATEGORIES } from '../data/siteContent';
import { EASE_LUXURY, MagneticWrap, Reveal, SectionHeading } from './MotionPrimitives';

const CAT_ICONS: Record<string, React.ElementType> = {
  'rail-metro': TrainFront,
  malls: Building2,
  'education-health': GraduationCap,
  'airport-highway': Plane,
};

interface ConnectivitySectionProps {
  onEnquire: (context: string) => void;
}

export function ConnectivitySection({ onEnquire }: ConnectivitySectionProps) {
  const [activeCat, setActiveCat] = useState(CONNECTIVITY_CATEGORIES[0].id);
  const current =
    CONNECTIVITY_CATEGORIES.find((c) => c.id === activeCat) ?? CONNECTIVITY_CATEGORIES[0];

  return (
    <section
      id="location"
      className="cream-pattern relative py-16 sm:py-24 lg:py-32 bg-[#fcf9f4] overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative z-10">
        <SectionHeading
          eyebrow="Prime Location"
          title="Flawless"
          italicAccent="Connectivity"
          subtitle="Located near Khadakpada, Parkglen Kalyan enjoys a well-connected address in Kalyan West with easy access to Kalyan Junction, proposed Metro Line 5, the expanding Ring Road corridor, top schools, healthcare, and commercial hubs."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Category Tabs & Animated Distance List */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="grid grid-cols-2 gap-2.5 mb-7">
                {CONNECTIVITY_CATEGORIES.map((cat) => {
                  const Icon = CAT_ICONS[cat.id];
                  const active = cat.id === activeCat;
                  return (
                    <motion.button
                      key={cat.id}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setActiveCat(cat.id)}
                      className={`relative rounded-2xl px-3 py-3 sm:px-4 sm:py-3.5 text-left border-2 transition-all cursor-pointer flex items-center gap-2 sm:gap-3 ${
                        active
                          ? 'bg-[#0d2016] text-[#f6f1e8] border-[#0d2016] shadow-lg'
                          : 'bg-white text-[#1b221e] border-[#dfd3be] hover:border-[#0d2016]/45'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0 ${
                          active ? 'text-[#dfbe78]' : 'text-[#0d2016]'
                        }`}
                      />
                      <span className="text-[11.5px] sm:text-[13px] font-bold leading-tight">
                        {cat.label}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="rounded-3xl bg-white border-2 border-[#dfd3be] p-5 sm:p-7 shadow-[0_18px_50px_rgba(13,32,22,0.08)] min-h-[260px] sm:min-h-[290px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE_LUXURY }}
                    className="space-y-4 sm:space-y-5"
                  >
                    {current.items.map((item, idx) => {
                      const pct = Math.min(Math.max((item.minutes / 45) * 100, 14), 100);
                      return (
                        <div key={item.name}>
                          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4 mb-2">
                            <div className="flex items-start sm:items-center gap-2 min-w-0">
                              <MapPin className="w-3.5 h-3.5 text-[#0d2016] shrink-0 mt-0.5 sm:mt-0" />
                              {item.href ? (
                                <a
                                  href={item.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="font-bold text-[13.5px] sm:text-[14.5px] text-[#0d2016] hover:text-[#8b6729] inline-flex items-center gap-1 underline decoration-[#0d2016]/40 underline-offset-4 leading-snug"
                                >
                                  {item.name}
                                  <ExternalLink className="w-3 h-3 shrink-0" />
                                </a>
                              ) : (
                                <span className="font-bold text-[13.5px] sm:text-[14.5px] text-[#1b221e] leading-snug">
                                  {item.name}
                                </span>
                              )}
                            </div>
                            <div className="pl-5.5 sm:pl-0 text-[11.5px] sm:text-[12.5px] text-[#4e5852] whitespace-nowrap font-medium shrink-0">
                              {item.distance} <span className="mx-1 text-[#8b6729]">|</span>{' '}
                              <span className="text-[#0d2016] font-bold">{item.time}</span>
                            </div>
                          </div>
                          <div className="relative h-1.5 w-full rounded-full bg-[#efe8da] overflow-visible">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: pct / 100 }}
                              transition={{
                                duration: 0.72,
                                delay: idx * 0.09,
                                ease: EASE_LUXURY,
                              }}
                              style={{ transformOrigin: '0% 50%' }}
                              className="h-full rounded-full bg-gradient-to-r from-[#0d2016] via-[#2d5a34] to-[#8b6729]"
                            />
                            <motion.span
                              initial={{ left: '0%', opacity: 0, scale: 0 }}
                              animate={{ left: `${pct}%`, opacity: 1, scale: 1 }}
                              transition={{
                                duration: 0.72,
                                delay: idx * 0.09,
                                ease: EASE_LUXURY,
                              }}
                              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#dfbe78] border-2 border-[#0d2016] shadow-[0_0_8px_rgba(223,190,120,0.85)]"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <Reveal delay={0.15}>
              <div className="mt-6 flex flex-wrap gap-3">
                <MagneticWrap className="w-full sm:w-auto">
                  <button
                    onClick={() => onEnquire('Book Site Visit & Route Guidance')}
                    className="btn-sheen w-full sm:w-auto rounded-full bg-[#0d2016] text-[#f6f1e8] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#143021] transition-colors cursor-pointer shadow-lg"
                  >
                    Book Site Visit
                  </button>
                </MagneticWrap>
              </div>
            </Reveal>
          </div>

          {/* Right Live Interactive Google Map */}
          <Reveal delay={0.18} className="lg:col-span-6">
            <div className="h-full min-h-[300px] sm:min-h-[380px] rounded-3xl overflow-hidden border-4 border-white bg-[#efe8da] shadow-[0_24px_60px_rgba(13,32,22,0.14)] relative">
              <iframe
                title="Tharwani Parkglen Kalyan West Location Map"
                src={BRAND.mapsEmbedUrl}
                className="w-full h-full min-h-[300px] sm:min-h-[380px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-3 left-3 right-3 sm:right-auto sm:bottom-4 sm:left-4 inline-flex items-center justify-center sm:justify-start gap-2 rounded-full bg-[#0d2016] text-[#f6f1e8] border border-[#dfbe78]/60 px-4 py-2.5 text-[11px] sm:text-[11.5px] font-bold tracking-wide hover:bg-[#143021] transition-colors shadow-xl"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#dfbe78] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#dfbe78]" />
                </span>
                <MapPin className="w-3.5 h-3.5 text-[#dfbe78]" />
                Near Khadakpada, Kalyan West
                <ExternalLink className="w-3 h-3 text-[#dfbe78]" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* All 4 Categories Summary Strip */}
        <Reveal delay={0.2}>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONNECTIVITY_CATEGORIES.map((cat) => (
              <motion.div
                key={cat.id}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-[#dfd3be] bg-white p-5 shadow-sm hover:border-[#0d2016]/40 transition-colors"
              >
                <h4 className="font-serif text-lg font-bold text-[#0d2016] mb-2.5">{cat.label}</h4>
                <ul className="space-y-1.5 text-[12.5px] text-[#4e5852]">
                  {cat.items.map((it) => (
                    <li key={it.name} className="flex justify-between gap-2">
                      <span className="truncate">{it.name}</span>
                      <span className="text-[#0d2016] font-bold shrink-0">{it.time}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
