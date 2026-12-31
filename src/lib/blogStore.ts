import { BLOG_POSTS, type BlogPost } from '../data/blogsData';

export interface StoredBlogPost extends BlogPost {
  status: 'published' | 'draft';
  updatedAt: string;
}

const STORAGE_KEY = 'parkglen_blogs_v1';
const AUTH_KEY = 'parkglen_admin_session_v1';
export const BLOGS_UPDATED_EVENT = 'parkglen:blogs-updated';

export const COVER_PRESETS = [
  { label: 'Aerial Twilight Estate', src: '/images/editorial/aerial-twilight.jpg' },
  { label: 'Twilight Towers Hero', src: '/images/editorial/hero-estate.jpg' },
  { label: 'Villa Living Interior', src: '/images/editorial/interior-villa.jpg' },
  { label: 'Grand Entrance Lobby', src: '/images/editorial/about-sanctuary.jpg' },
  { label: 'Resort Swimming Pool', src: '/images/amenities/l25-swimming-pool.jpg' },
  { label: 'Sunken Bonfire Lounge', src: '/images/amenities/l29-sunken-bonfire.jpg' },
];

export const BLOG_CATEGORIES = [
  'Destination',
  'Investment',
  'Buyer Guide',
  'Project Update',
  'Connectivity',
  'Lifestyle',
];

function getDefaultPosts(): StoredBlogPost[] {
  return BLOG_POSTS.map((post) => ({
    ...post,
    status: 'published',
    updatedAt: new Date().toISOString(),
  }));
}

export function loadAllBlogs(): StoredBlogPost[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultPosts();
    const parsed = JSON.parse(raw) as StoredBlogPost[];
    if (!Array.isArray(parsed) || parsed.length === 0) return getDefaultPosts();
    return parsed;
  } catch {
    return getDefaultPosts();
  }
}

export function loadPublishedBlogs(): StoredBlogPost[] {
  return loadAllBlogs().filter((p) => p.status === 'published');
}

export function saveAllBlogs(posts: StoredBlogPost[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  window.dispatchEvent(new CustomEvent(BLOGS_UPDATED_EVENT));
}

export function resetDefaultBlogs(): StoredBlogPost[] {
  const defaults = getDefaultPosts();
  saveAllBlogs(defaults);
  return defaults;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function estimateReadTime(post: Pick<StoredBlogPost, 'excerpt' | 'sections'>): string {
  const words = [
    post.excerpt,
    ...post.sections.flatMap((s) => [
      s.heading || '',
      ...(s.paragraphs || []),
      ...(s.bullets || []),
    ]),
  ]
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 180));
  return `${mins} min read`;
}

export function getAdminPasscode(): string {
  const envPass = import.meta.env.VITE_ADMIN_PASSCODE as string | undefined;
  return envPass && envPass.trim() ? envPass.trim() : 'parkglen2026';
}

export function isAdminAuthenticated(): boolean {
  try {
    return window.sessionStorage.getItem(AUTH_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setAdminAuthenticated(val: boolean): void {
  try {
    if (val) window.sessionStorage.setItem(AUTH_KEY, 'true');
    else window.sessionStorage.removeItem(AUTH_KEY);
  } catch {
    // ignore storage restrictions
  }
}
