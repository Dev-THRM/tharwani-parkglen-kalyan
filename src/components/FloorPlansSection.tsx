import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Lock, Sparkles } from 'lucide-react';
import { FLOOR_PLANS, LAYOUT_HIGHLIGHTS } from '../data/siteContent';
import {
  EASE_LUXURY,
  MagneticWrap,
  ParallaxImage,
  Reveal,
  SectionHeading,
} from './MotionPrimitives';

interface FloorPlansSectionProps {
  onEnquire: (context: string) => void;
}

export function FloorPlansSection({ onEnquire }: FloorPlansSectionProps) {
  const [selectedId, setSelectedId] = useState(FLOOR_PLANS[1].id);
  const selected = FLOOR_PLANS.find((p) => p.id === selectedId) ?? FLOOR_PLANS[0];

  return (
    <section
      id="floor-plans"
      className="cream-pattern relative py-16 sm:py-24 lg:py-32 bg-[#f6f1e8] overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative z-10">
        <SectionHeading
          eyebrow="Residences"
          title="Floor Plans &"
          italicAccent="Layouts"
          subtitle="Tharwani Parkglen offers thoughtfully planned 1, 2 and 3 BHK villa flats in Kalyan West designed for efficient space utilization, cross-ventilation, and comfortable family living. Exact unit dimensions are shared on request."
        />

        {/* Interactive Config Selector (3 Clean Configurations Side-by-Side on Mobile) */}
        <div className="mt-9 sm:mt-11 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-3">
          {FLOOR_PLANS.map((plan) => {
            const active = plan.id === selectedId;
            return (
              <button
                key={plan.id}
                onClick={() => setSelectedId(plan.id)}
                className={`relative px-2 py-2.5 sm:px-7 sm:py-3.5 rounded-xl sm:rounded-2xl text-center transition-all duration-300 cursor-pointer border-2 sm:min-w-[170px] ${
                  active
                    ? 'border-[#0d2016] text-[#f6f1e8] shadow-lg'
                    : 'border-[#dfd3be] bg-white text-[#1b221e] hover:border-[#0d2016]/50'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="planActivePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-[10px] sm:rounded-2xl bg-[#0d2016]"
                  />
                )}
                <span className="relative z-10 block">
                  <span
                    className={`block text-[8.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] font-bold truncate ${
                      active ? 'text-[#dfbe78]' : 'text-[#8b6729]'
                    }`}
                  >
                    {plan.badge}
                  </span>
                  <span className="font-serif text-[14px] min-[400px]:text-[15.5px] sm:text-[21px] font-semibold mt-0.5 block whitespace-nowrap">
                    {plan.config}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Plan Showcase Card */}
        <Reveal delay={0.1}>
          <div className="mt-10 rounded-3xl border-2 border-[#dfd3be] bg-white overflow-hidden shadow-[0_24px_64px_rgba(13,32,22,0.1)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
              transition={{ duration: 0.42, ease: EASE_LUXURY }}
              className="grid lg:grid-cols-12"
            >
              {/* Left Blurred Floorplan Preview */}
              <div className="lg:col-span-7 relative bg-[#fcf9f4] min-h-[300px] sm:min-h-[420px] flex items-center justify-center p-4 sm:p-10 border-b lg:border-b-0 lg:border-r border-[#dfd3be]">
                <img
                  src={selected.image}
                  alt={`${selected.config} floor plan preview`}
                  className="max-h-[260px] sm:max-h-[360px] w-auto object-contain select-none"
                />

                <div className="absolute inset-0 bg-[#0d2016]/15 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 sm:p-6 text-center">
                  <motion.div
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, ease: EASE_LUXURY }}
                    className="rounded-2xl bg-[#f6f1e8]/96 backdrop-blur-md border-2 border-[#0d2016]/20 px-5 py-5 sm:px-7 sm:py-6 shadow-2xl w-full max-w-sm"
                  >
                    <div className="animate-float w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-full bg-[#0d2016] text-[#dfbe78] flex items-center justify-center mb-2.5 sm:mb-3 shadow-md">
                      <Lock className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                    </div>
                    <h4 className="font-serif text-xl sm:text-2xl text-[#0d2016] font-semibold">
                      Unlock Full Floor Plan
                    </h4>
                    <p className="mt-1.5 text-[12.2px] sm:text-[12.8px] leading-relaxed text-[#4e5852]">
                      Receive the official dimensioned PDF layout, verified carpet areas &amp;
                      exclusive cost sheet for <strong>{selected.config}</strong>.
                    </p>
                    <button
                      onClick={() => onEnquire(`Unlock Floor Plan: ${selected.config}`)}
                      className="btn-sheen mt-4 w-full rounded-full bg-[#0d2016] text-[#f6f1e8] py-3 sm:py-3.5 text-[11px] sm:text-[11.5px] font-bold uppercase tracking-[0.14em] hover:bg-[#143021] cursor-pointer shadow-md"
                    >
                      Request Floor Plan PDF
                    </button>
                  </motion.div>
                </div>
              </div>

              {/* Right Specs & Summary */}
              <div className="lg:col-span-5 p-5 sm:p-10 flex flex-col justify-between bg-white">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#efe8da] border border-[#0d2016]/20 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#0d2016]">
                    <Sparkles className="w-3 h-3 text-[#8b6729]" />
                    {selected.badge}
                  </span>

                  <h3 className="mt-4 font-serif text-3xl sm:text-[2.5rem] text-[#0d2016] font-bold leading-none">
                    {selected.config}
                  </h3>

                  <div className="mt-5 sm:mt-6 h-px w-full bg-[#dfd3be]" />

                  <p className="mt-4 sm:mt-5 text-[14px] sm:text-[14.8px] leading-[1.72] text-[#4e5852]">
                    {selected.summary}
                  </p>

                  <p className="mt-3 text-[11.5px] text-[#5b635d]">
                    Note: Availability varies by tower and floor. Contact the sales office at +91
                    7888179243 for the latest official floor plans and cost sheets.
                  </p>
                </div>

                <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <MagneticWrap className="w-full sm:flex-1 sm:min-w-[160px]">
                    <button
                      onClick={() => onEnquire(`Cost Sheet & Area Details: ${selected.config}`)}
                      className="btn-sheen w-full rounded-full bg-[#0d2016] text-[#f6f1e8] py-3.5 px-6 text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#143021] transition-colors cursor-pointer shadow-md"
                    >
                      Get Cost Sheet
                    </button>
                  </MagneticWrap>
                  <button
                    onClick={() => onEnquire('Book Home Pick & Drop for Site Visit')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-[#0d2016]/25 text-[#0d2016] py-3.5 px-5 text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#efe8da] transition-colors cursor-pointer"
                  >
                    Home Pick &amp; Drop
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          </div>
        </Reveal>

        {/* All 3 Typologies Compact Summary Strip */}
        <Reveal delay={0.14}>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {FLOOR_PLANS.map((plan) => (
              <motion.button
                key={plan.id}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedId(plan.id)}
                className={`text-left rounded-2xl p-5 border-2 transition-all cursor-pointer ${
                  plan.id === selectedId
                    ? 'bg-[#0d2016] text-[#f6f1e8] border-[#0d2016] shadow-lg'
                    : 'bg-white text-[#1b221e] border-[#dfd3be] hover:border-[#0d2016]/45'
                }`}
              >
                <div
                  className={`text-[10.5px] uppercase tracking-[0.18em] font-bold ${
                    plan.id === selectedId ? 'text-[#dfbe78]' : 'text-[#8b6729]'
                  }`}
                >
                  {plan.badge}
                </div>
                <div className="font-serif text-[22px] font-semibold mt-1">{plan.config}</div>
                <div
                  className={`text-[12px] mt-1 font-medium ${
                    plan.id === selectedId ? 'text-[#f6f1e8]/85' : 'text-[#4e5852]'
                  }`}
                >
                  Official Layout on Request
                </div>
              </motion.button>
            ))}
          </div>
        </Reveal>

        {/* Editorial Villa Interior Showcase + Layout Highlights */}
        <div className="mt-20 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <ParallaxImage
              src="/images/editorial/interior-villa.jpg"
              alt="Luxury villa-style living and dining interior at Tharwani Parkglen"
              className="aspect-[16/10] rounded-3xl shadow-[0_24px_60px_rgba(13,32,22,0.14)] border-4 border-white"
              depth={24}
            />
          </div>
          <div className="lg:col-span-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0d2016] mb-2">
              Architectural Craft
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#0d2016] font-semibold">
              Layout <span className="italic text-[#8b6729]">Highlights</span>
            </h3>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {LAYOUT_HIGHLIGHTS.map((lh, idx) => (
                <motion.div
                  key={lh.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ delay: idx * 0.05, duration: 0.5, ease: EASE_LUXURY }}
                  whileHover={{ y: -3 }}
                  className="rounded-xl border border-[#dfd3be] bg-white p-4 flex items-start gap-3 shadow-sm hover:border-[#0d2016]/40 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-[#0d2016] text-[#dfbe78] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="font-bold text-[13.5px] text-[#0d2016]">{lh.title}</div>
                    <div className="text-[12.2px] leading-relaxed text-[#4e5852] mt-0.5">
                      {lh.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
