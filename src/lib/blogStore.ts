import { BLOG_POSTS, type BlogPost, type BlogSectionBlock } from '../data/blogsData';
import { isSupabaseConfigured, supabase } from './supabase';

export interface StoredBlogPost extends BlogPost {
  status: 'published' | 'draft';
  updatedAt: string;
}

interface BlogRow {
  id: string;
  slug: string;
  category: string;
  title: string;
  date: string;
  read_time: string;
  image: string;
  excerpt: string;
  sections: BlogSectionBlock[];
  status: 'published' | 'draft';
  updated_at: string;
}

export const BLOGS_UPDATED_EVENT = 'parkglen:blogs-updated';

export const COVER_PRESETS = [
  { label: 'Waterfront Elevation', src: '/images/project/real-elevation-7.jpg' },
  { label: 'Grand Sunset Facade', src: '/images/project/real-elevation-1.jpg' },
  { label: 'Golden Sunrise View', src: '/images/project/real-elevation-3.jpg' },
  { label: 'Night Aerial Towers', src: '/images/project/real-elevation-8.jpg' },
  { label: 'Pool Deck & Cabana', src: '/images/project/real-pool-cabana.jpg' },
  { label: 'Grand Drop-Off Fountain', src: '/images/project/real-dropoff-fountain.jpg' },
];

const LEGACY_IMAGE_MAP: Record<string, string> = {
  '/images/editorial/aerial-twilight.jpg': '/images/project/real-elevation-7.jpg',
  '/images/editorial/hero-estate.jpg': '/images/project/real-elevation-1.jpg',
  '/images/editorial/interior-villa.jpg': '/images/project/real-twilight-plaza.jpg',
  '/images/editorial/about-sanctuary.jpg': '/images/project/real-dropoff-fountain.jpg',
};

export const BLOG_CATEGORIES = [
  'Destination',
  'Investment',
  'Buyer Guide',
  'Project Update',
  'Connectivity',
  'Lifestyle',
];

function rowToPost(row: BlogRow): StoredBlogPost {
  return {
    id: row.id,
    slug: row.slug,
    category: row.category,
    title: row.title,
    date: row.date,
    readTime: row.read_time,
    image: LEGACY_IMAGE_MAP[row.image] ?? row.image,
    excerpt: row.excerpt,
    sections: Array.isArray(row.sections) ? row.sections : [],
    status: row.status,
    updatedAt: row.updated_at,
  };
}

function postToRow(post: StoredBlogPost) {
  return {
    id: post.id,
    slug: post.slug,
    category: post.category,
    title: post.title,
    date: post.date,
    read_time: post.readTime,
    image: post.image,
    excerpt: post.excerpt,
    sections: post.sections,
    status: post.status,
    updated_at: new Date().toISOString(),
  };
}

export function getSeededFallbackPosts(): StoredBlogPost[] {
  return BLOG_POSTS.map((post) => ({
    ...post,
    status: 'published',
    updatedAt: new Date().toISOString(),
  }));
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

/** Public reader: fetch live published blogs from Supabase (falls back cleanly to seeded posts) */
export async function fetchPublishedBlogs(): Promise<StoredBlogPost[]> {
  if (!isSupabaseConfigured || !supabase) {
    return getSeededFallbackPosts();
  }
  try {
    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false });

    if (error || !data) {
      return getSeededFallbackPosts();
    }
    if (data.length === 0) {
      return [];
    }
    return (data as BlogRow[]).map(rowToPost);
  } catch {
    return getSeededFallbackPosts();
  }
}

/** Admin: fetch all blogs (published + drafts) */
export async function fetchAllBlogsAdmin(): Promise<{
  posts: StoredBlogPost[];
  error?: string;
}> {
  if (!supabase) return { posts: [], error: 'Supabase is not configured.' };
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return { posts: [], error: error.message };
  return { posts: ((data as BlogRow[]) || []).map(rowToPost) };
}

/** Admin: create or update a blog post */
export async function upsertBlogPost(post: StoredBlogPost): Promise<{ error?: string }> {
  if (!supabase) return { error: 'Supabase is not configured.' };
  const { error } = await supabase.from('blogs').upsert(postToRow(post), { onConflict: 'id' });
  if (error) return { error: error.message };
  window.dispatchEvent(new CustomEvent(BLOGS_UPDATED_EVENT));
  return {};
}

/** Admin: toggle published/draft status */
export async function updateBlogStatus(
  id: string,
  status: 'published' | 'draft'
): Promise<{ error?: string }> {
  if (!supabase) return { error: 'Supabase is not configured.' };
  const { error } = await supabase
    .from('blogs')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) return { error: error.message };
  window.dispatchEvent(new CustomEvent(BLOGS_UPDATED_EVENT));
  return {};
}

/** Admin: delete a blog post */
export async function deleteBlogPost(id: string): Promise<{ error?: string }> {
  if (!supabase) return { error: 'Supabase is not configured.' };
  const { error } = await supabase.from('blogs').delete().eq('id', id);
  if (error) return { error: error.message };
  window.dispatchEvent(new CustomEvent(BLOGS_UPDATED_EVENT));
  return {};
}

/** Admin: upload cover image to public Supabase Storage bucket `blog-covers` */
export async function uploadCoverImage(file: File): Promise<{ url?: string; error?: string }> {
  if (!supabase) return { error: 'Supabase is not configured.' };
  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const filePath = `covers/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from('blog-covers')
    .upload(filePath, file, { cacheControl: '31536000', upsert: false });

  if (error) return { error: error.message };

  const { data } = supabase.storage.from('blog-covers').getPublicUrl(filePath);
  return { url: data.publicUrl };
}
