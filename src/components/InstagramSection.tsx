import { useEffect, useState } from 'react';
import { ArrowUpRight, Film, Image as ImageIcon, Instagram, Play } from 'lucide-react';
import {
  DEFAULT_INSTAGRAM_POSTS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_PROFILE_URL,
  type InstagramPost,
} from '../data/instagramData';
import { Reveal, SectionHeading } from './MotionPrimitives';

interface RawFeedItem {
  id?: string;
  mediaType?: string;
  media_type?: string;
  isReel?: boolean;
  mediaUrl?: string;
  media_url?: string;
  thumbnailUrl?: string;
  thumbnail_url?: string;
  caption?: string;
  permalink?: string;
}

function normalizeFeedItem(item: RawFeedItem, index: number): InstagramPost | null {
  const mediaType = (item.mediaType ?? item.media_type ?? '').toUpperCase();
  const isReel = Boolean(item.isReel) || mediaType === 'VIDEO' || mediaType === 'REEL';
  const image = item.thumbnailUrl ?? item.thumbnail_url ?? item.mediaUrl ?? item.media_url ?? '';
  if (!image) return null;

  return {
    id: item.id ?? `ig-live-${index}`,
    type: isReel ? 'reel' : 'post',
    image,
    caption: (item.caption ?? '').split('\n')[0].slice(0, 88) || 'Tharwani Parkglen Kalyan West',
    permalink: item.permalink ?? INSTAGRAM_PROFILE_URL,
  };
}

export function InstagramSection() {
  const [posts, setPosts] = useState<InstagramPost[]>(DEFAULT_INSTAGRAM_POSTS);

  useEffect(() => {
    const feedUrl = import.meta.env.VITE_INSTAGRAM_FEED_URL as string | undefined;
    if (!feedUrl) return;

    let cancelled = false;
    fetch(feedUrl)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        const rawList: RawFeedItem[] = Array.isArray(data)
          ? data
          : Array.isArray(data.posts)
            ? data.posts
            : Array.isArray(data.data)
              ? data.data
              : [];
        const normalized = rawList
          .map((item, idx) => normalizeFeedItem(item, idx))
          .filter((item): item is InstagramPost => item !== null);
        if (normalized.length >= 3) {
          setPosts(normalized);
        }
      })
      .catch(() => {
        // Keep curated fallback feed silently on network/feed error
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Duplicate list seamlessly for an unbroken infinite right-to-left marquee loop
  const trackPosts = [...posts, ...posts];

  return (
    <section
      id="instagram"
      className="cream-pattern relative py-16 sm:py-24 bg-[#eef4ef] overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-12">
          <SectionHeading
            eyebrow={INSTAGRAM_HANDLE}
            title="Instagram"
            italicAccent="Reels & Posts"
            subtitle="Step inside Tharwani Parkglen through our latest walkthroughs, site updates, and lifestyle moments."
            align="left"
          />

          <Reveal delay={0.12}>
            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-sheen shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#2f6f46] hover:bg-[#3e8a59] text-[#ffffff] px-6 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.12em] transition-colors w-full sm:w-auto"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow Us</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </Reveal>
        </div>
      </div>

      {/* Infinite Right-to-Left Vertical 9:16 Reels & Posts Strip (pauses on hover) */}
      <div className="marquee-mask w-full overflow-hidden py-2">
        <div
          className="animate-img-marquee-left flex items-stretch gap-4 sm:gap-5 w-max px-2"
          style={{ animationDuration: `${Math.max(posts.length * 5.5, 36)}s` }}
        >
          {trackPosts.map((item, idx) => (
            <a
              key={`${item.id}-${idx}`}
              href={item.permalink}
              target="_blank"
              rel="noreferrer"
              aria-label={`${item.type === 'reel' ? 'Watch Reel' : 'View Post'}: ${item.caption}`}
              className="group relative shrink-0 w-[210px] sm:w-[248px] lg:w-[272px] aspect-[9/16] rounded-[22px] sm:rounded-[26px] overflow-hidden border border-[#c6dacb] bg-[#163022] transition-transform duration-300 hover:-translate-y-1.5"
            >
              <img
                src={item.image}
                alt={item.caption}
                width={540}
                height={960}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Subtle bottom scrim for crisp caption readability */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25" />

              {/* Top-left Reel / Post indicator pill */}
              <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-black/48 backdrop-blur-md border border-white/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                {item.type === 'reel' ? (
                  <>
                    <Film className="w-3 h-3" />
                    <span>Reel</span>
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-3 h-3" />
                    <span>Post</span>
                  </>
                )}
              </div>

              {/* Center play button on Reels */}
              {item.type === 'reel' && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/90 text-[#2f6f46] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
                  </span>
                </div>
              )}

              {/* Bottom caption & handle */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                <p className="text-[13px] sm:text-[13.5px] font-semibold leading-snug line-clamp-2 text-white">
                  {item.caption}
                </p>
                <div className="mt-2.5 flex items-center justify-between gap-2 text-[10.5px] font-semibold text-white/80">
                  <span className="truncate">{INSTAGRAM_HANDLE}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
