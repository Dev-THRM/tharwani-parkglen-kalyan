import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar, Clock, X } from 'lucide-react';
import { BLOG_INTRO, type BlogPost } from '../data/blogsData';
import {
  BLOGS_UPDATED_EVENT,
  fetchPublishedBlogs,
  getSeededFallbackPosts,
} from '../lib/blogStore';
import { EASE_LUXURY, Reveal, SectionHeading, TiltCard } from './MotionPrimitives';

interface BlogsSectionProps {
  onEnquire: (context: string) => void;
}

export function BlogsSection({ onEnquire }: BlogsSectionProps) {
  const [posts, setPosts] = useState<BlogPost[]>(() => getSeededFallbackPosts());
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    let active = true;
    const sync = () => {
      fetchPublishedBlogs().then((data) => {
        if (active) setPosts(data);
      });
    };
    sync();
    window.addEventListener(BLOGS_UPDATED_EVENT, sync);
    return () => {
      active = false;
      window.removeEventListener(BLOGS_UPDATED_EVENT, sync);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    if (activePost) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePost]);

  return (
    <section
      id="blogs"
      className="cream-pattern relative py-16 sm:py-24 lg:py-32 bg-[#ffffff] overflow-x-clip"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative z-10">
        <SectionHeading
          eyebrow="Insights & Updates"
          title="Tharwani Parkglen"
          italicAccent="Blogs"
          subtitle={BLOG_INTRO}
        />

        {/* Editorial 3-Column Blog Grid */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {posts.map((post, idx) => (
            <Reveal key={post.id} delay={idx * 0.1} blur>
              <TiltCard
                onClick={() => setActivePost(post)}
                className="group rounded-3xl overflow-hidden bg-white border border-[#c7dfd0] hover:border-[#8ab398] shadow-[0_14px_38px_rgba(47,111,70,0.07)] hover:shadow-[0_24px_56px_rgba(47,111,70,0.14)] transition-all duration-300 cursor-pointer flex flex-col"
              >
                {/* Cover Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#2f6f46]">
                  <img
                    src={post.image}
                    alt={post.title}
                    width={640}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#235535]/60 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-[#2f6f46]/88 backdrop-blur-md border border-[#d5ebdd]/45 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d5ebdd]">
                    {post.category}
                  </span>
                </div>

                {/* Card Copy */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-[11.5px] font-semibold text-[#5b635d] mb-3">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#327a4d]" />
                        {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#327a4d]" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-serif text-[20px] sm:text-[21px] font-bold text-[#2f6f46] leading-snug group-hover:text-[#327a4d] transition-colors">
                      {post.title}
                    </h3>

                    <p className="mt-3 text-[13.8px] leading-[1.68] text-[#4e5852]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#e6f2ea] flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#2f6f46] group-hover:text-[#327a4d] transition-colors">
                      Read Article
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                    </span>
                    <span className="font-serif italic text-[13px] text-[#327a4d]/75 font-semibold">
                      0{idx + 1}
                    </span>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Interactive Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <div className="fixed inset-0 z-[94] flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePost(null)}
              className="absolute inset-0 bg-[#235535]/82 backdrop-blur-sm"
            />
            <motion.article
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.36, ease: EASE_LUXURY }}
              data-lenis-prevent
              className="relative max-w-3xl w-full max-h-[90svh] sm:max-h-[86vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[#f3f8f4] text-[#1b221e] shadow-2xl border-2 border-[#d5ebdd]/45"
            >
              {/* Modal Cover Image */}
              <div className="relative aspect-[16/10] sm:aspect-[21/9] min-h-[170px] overflow-hidden bg-[#2f6f46]">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#235535]/88 via-[#235535]/30 to-transparent" />
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  aria-label="Close article"
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#f3f8f4] text-[#2f6f46] flex items-center justify-center shadow-lg hover:bg-[#2f6f46] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6">
                  <span className="inline-block rounded-full bg-[#ffffff] text-[#2f6f46] px-3 py-0.5 text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.2em] mb-1.5 sm:mb-2">
                    {activePost.category}
                  </span>
                  <h3 className="font-serif text-lg sm:text-3xl font-bold text-[#ffffff] leading-snug">
                    {activePost.title}
                  </h3>
                </div>
              </div>

              {/* Article Body */}
              <div className="p-5 sm:p-9">
                <div className="flex flex-wrap items-center gap-5 pb-5 mb-6 border-b border-[#c7dfd0] text-[12px] font-semibold text-[#5b635d]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#327a4d]" />
                    {activePost.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#327a4d]" />
                    {activePost.readTime}
                  </span>
                </div>

                <div className="space-y-6 text-[15px] leading-[1.78] text-[#4e5852]">
                  {activePost.sections.map((sec, i) => (
                    <div key={i} className="space-y-3">
                      {sec.heading && (
                        <h4 className="font-serif text-[21px] font-bold text-[#2f6f46] pt-1">
                          {sec.heading}
                        </h4>
                      )}
                      {sec.paragraphs?.map((p, pi) => (
                        <p key={pi}>{p}</p>
                      ))}
                      {sec.bullets && (
                        <ul className="space-y-2 pl-1">
                          {sec.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#2f6f46] mt-2.5 shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                {/* Bottom CTA inside Reader */}
                <div className="mt-9 pt-6 border-t border-[#c7dfd0] flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-[#ffffff] p-5 border border-[#8ab398]/30">
                  <div>
                    <p className="font-serif text-lg font-bold text-[#2f6f46]">
                      Interested in Tharwani Parkglen?
                    </p>
                    <p className="text-[12.5px] text-[#4e5852]">
                      Request the latest floor plans, brochure &amp; site visit appointment.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const title = activePost.title;
                      setActivePost(null);
                      onEnquire(`Blog Enquiry: ${title}`);
                    }}
                    className="btn-sheen shrink-0 rounded-full bg-[#2f6f46] hover:bg-[#3e8a59] text-white border border-[#2f6f46] px-6 py-3 text-xs font-bold uppercase tracking-[0.13em] transition-colors cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
