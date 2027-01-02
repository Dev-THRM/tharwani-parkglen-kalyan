export interface InstagramPost {
  id: string;
  type: 'reel' | 'post';
  image: string;
  caption: string;
  permalink: string;
}

export const INSTAGRAM_HANDLE = '@tharwaniparkglenkalyan.in';
export const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/tharwaniparkglenkalyan.in/';

/**
 * Fallback curated Reels & Posts shown until a live Instagram JSON feed
 * (e.g. Behold.so via VITE_INSTAGRAM_FEED_URL) is connected.
 * Swap any image/caption/permalink here anytime to feature specific posts.
 */
export const DEFAULT_INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    type: 'reel',
    image: '/images/project/real-pool-cabana.jpg',
    caption: 'Resort-style pool deck & private cabana views at Parkglen',
    permalink: INSTAGRAM_PROFILE_URL,
  },
  {
    id: 'ig-2',
    type: 'post',
    image: '/images/project/real-elevation-7.jpg',
    caption: 'Daytime waterfront skyline — 4 luxury towers in Kalyan West',
    permalink: INSTAGRAM_PROFILE_URL,
  },
  {
    id: 'ig-3',
    type: 'reel',
    image: '/images/project/real-twilight-plaza.jpg',
    caption: 'Evening lights across the twilight plaza & hammock court',
    permalink: INSTAGRAM_PROFILE_URL,
  },
  {
    id: 'ig-4',
    type: 'post',
    image: '/images/project/real-elevation-3.jpg',
    caption: 'Golden sunrise mornings overlooking lush green expanses',
    permalink: INSTAGRAM_PROFILE_URL,
  },
  {
    id: 'ig-5',
    type: 'reel',
    image: '/images/project/real-sports-court.jpg',
    caption: 'Multi-sport box court & elevated BBQ lounge lifestyle',
    permalink: INSTAGRAM_PROFILE_URL,
  },
  {
    id: 'ig-6',
    type: 'post',
    image: '/images/project/real-dropoff-fountain.jpg',
    caption: 'Grand arrival drop-off plaza with sculptural fountain',
    permalink: INSTAGRAM_PROFILE_URL,
  },
  {
    id: 'ig-7',
    type: 'reel',
    image: '/images/project/real-elevation-8.jpg',
    caption: 'Illuminated night aerial view of Tharwani Parkglen Kalyan',
    permalink: INSTAGRAM_PROFILE_URL,
  },
  {
    id: 'ig-8',
    type: 'post',
    image: '/images/project/real-podium-temple.jpg',
    caption: 'Serene podium lawn, yoga deck & tranquil temple courtyard',
    permalink: INSTAGRAM_PROFILE_URL,
  },
];
