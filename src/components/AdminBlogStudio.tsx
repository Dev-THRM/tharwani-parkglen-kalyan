import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Search,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { BRAND } from '../data/siteContent';
import type { BlogSectionBlock } from '../data/blogsData';
import { supabase } from '../lib/supabase';
import {
  BLOG_CATEGORIES,
  COVER_PRESETS,
  deleteBlogPost,
  estimateReadTime,
  fetchAllBlogsAdmin,
  slugify,
  updateBlogStatus,
  uploadCoverImage,
  upsertBlogPost,
  type StoredBlogPost,
} from '../lib/blogStore';
import { EASE_LUXURY } from './MotionPrimitives';

interface AdminBlogStudioProps {
  onExit: () => void;
}

function createEmptyPost(): StoredBlogPost {
  const today = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  return {
    id: `post-${Date.now()}`,
    slug: '',
    category: 'Project Update',
    title: '',
    date: today,
    readTime: '3 min read',
    image: COVER_PRESETS[0].src,
    excerpt: '',
    sections: [{ heading: '', paragraphs: [''], bullets: [] }],
    status: 'draft',
    updatedAt: new Date().toISOString(),
  };
}

export function AdminBlogStudio({ onExit }: AdminBlogStudioProps) {
  const [authChecking, setAuthChecking] = useState(true);
  const [authedEmail, setAuthedEmail] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState('');
  const [passInput, setPassInput] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');

  const [posts, setPosts] = useState<StoredBlogPost[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [dbError, setDbError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all');

  const [editing, setEditing] = useState<StoredBlogPost | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [editorTab, setEditorTab] = useState<'write' | 'preview'>('write');
  const [toast, setToast] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const showToast = (msg: string) => setToast(msg);

  const loadPosts = async () => {
    setLoadingPosts(true);
    setDbError('');
    const { posts: rows, error } = await fetchAllBlogsAdmin();
    setLoadingPosts(false);
    if (error) {
      setDbError(error);
    } else {
      setPosts(rows);
    }
  };

  // Restore active Supabase session on mount
  useEffect(() => {
    if (!supabase) {
      setAuthChecking(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      const email = data.session?.user?.email ?? null;
      setAuthedEmail(email);
      setAuthChecking(false);
      if (email) {
        loadPosts();
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const email = session?.user?.email ?? null;
      setAuthedEmail(email);
      if (email) {
        loadPosts();
      } else {
        setPosts([]);
      }
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setAuthError('Supabase is not configured. Check your environment variables.');
      return;
    }
    setAuthError('');
    setSigningIn(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: emailInput.trim(),
      password: passInput,
    });
    setSigningIn(false);

    if (error || !data.session) {
      setAuthError(error?.message || 'Invalid email or password.');
      return;
    }
    setPassInput('');
    setAuthedEmail(data.user.email ?? emailInput.trim());
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    setAuthedEmail(null);
    setEditing(null);
  };

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      if (filter !== 'all' && p.status !== filter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [posts, filter, search]);

  const stats = useMemo(
    () => ({
      total: posts.length,
      published: posts.filter((p) => p.status === 'published').length,
      drafts: posts.filter((p) => p.status === 'draft').length,
    }),
    [posts]
  );

  const openNew = () => {
    setEditing(createEmptyPost());
    setEditorTab('write');
  };

  const openEdit = (post: StoredBlogPost) => {
    setEditing(JSON.parse(JSON.stringify(post)) as StoredBlogPost);
    setEditorTab('write');
  };

  const persistPost = async (status: StoredBlogPost['status']) => {
    if (!editing) return;
    if (!editing.title.trim()) {
      showToast('Please enter a blog title first.');
      return;
    }
    const cleanSlug = editing.slug.trim() || slugify(editing.title);
    const cleanedSections = editing.sections
      .map((s) => ({
        heading: s.heading?.trim() || undefined,
        paragraphs: (s.paragraphs || []).map((p) => p.trim()).filter(Boolean),
        bullets: (s.bullets || []).map((b) => b.trim()).filter(Boolean),
      }))
      .filter((s) => s.heading || s.paragraphs.length > 0 || s.bullets.length > 0);

    const finalPost: StoredBlogPost = {
      ...editing,
      title: editing.title.trim(),
      slug: cleanSlug,
      excerpt: editing.excerpt.trim() || cleanedSections[0]?.paragraphs?.[0]?.slice(0, 150) || '',
      sections: cleanedSections.length > 0 ? cleanedSections : [{ paragraphs: [''] }],
      readTime: estimateReadTime({ ...editing, sections: cleanedSections }),
      status,
      updatedAt: new Date().toISOString(),
    };

    setSaving(true);
    const { error } = await upsertBlogPost(finalPost);
    setSaving(false);

    if (error) {
      showToast(`Error saving: ${error}`);
      return;
    }

    await loadPosts();
    setEditing(null);
    showToast(status === 'published' ? 'Blog published live!' : 'Saved as draft.');
  };

  const handleToggleStatus = async (post: StoredBlogPost) => {
    const nextStatus: StoredBlogPost['status'] =
      post.status === 'published' ? 'draft' : 'published';
    const { error } = await updateBlogStatus(post.id, nextStatus);
    if (error) {
      showToast(`Error: ${error}`);
      return;
    }
    setPosts((prev) =>
      prev.map((p) => (p.id === post.id ? { ...p, status: nextStatus } : p))
    );
    showToast(nextStatus === 'published' ? 'Post published live!' : 'Moved to drafts.');
  };

  const handleDelete = async (id: string) => {
    const { error } = await deleteBlogPost(id);
    if (error) {
      showToast(`Error: ${error}`);
      return;
    }
    setPosts((prev) => prev.filter((p) => p.id !== id));
    setConfirmDeleteId(null);
    showToast('Post deleted.');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Please choose an image under 5 MB.');
      return;
    }
    setUploadingImage(true);
    const { url, error } = await uploadCoverImage(file);
    setUploadingImage(false);

    if (error || !url) {
      showToast(`Upload failed: ${error || 'Try again.'}`);
      return;
    }
    setEditing({ ...editing, image: url });
    showToast('Cover image uploaded!');
  };

  const updateSection = (idx: number, patch: Partial<BlogSectionBlock>) => {
    if (!editing) return;
    const next = editing.sections.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    setEditing({ ...editing, sections: next });
  };

  const addSection = () => {
    if (!editing) return;
    setEditing({
      ...editing,
      sections: [...editing.sections, { heading: '', paragraphs: [''], bullets: [] }],
    });
  };

  const removeSection = (idx: number) => {
    if (!editing || editing.sections.length <= 1) return;
    setEditing({ ...editing, sections: editing.sections.filter((_, i) => i !== idx) });
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#0d2016] text-[#dfbe78] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin" />
      </div>
    );
  }

  // Real Supabase Email + Password Login
  if (!authedEmail) {
    return (
      <div className="min-h-screen bg-[#0d2016] text-[#f6f1e8] flex flex-col items-center justify-center px-5 py-12 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-[#c59f56]/12 blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: EASE_LUXURY }}
          className="relative w-full max-w-md rounded-3xl bg-[#fcf9f4] text-[#1b221e] p-8 sm:p-10 shadow-2xl border border-[#dfbe78]/40"
        >
          <div className="flex items-center justify-between mb-8">
            <img src={BRAND.logo} alt="Tharwani Parkglen" className="h-8 w-auto" />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0d2016] text-[#dfbe78] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
              <Lock className="w-3 h-3" />
              Admin
            </span>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] font-bold text-[#0d2016] mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                autoFocus
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="admin@parkglenkalyan.com"
                className="w-full rounded-xl border-2 border-[#dfd3be] bg-white px-4 py-3.5 text-base sm:text-sm focus:outline-none focus:border-[#0d2016]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] font-bold text-[#0d2016] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={passInput}
                  onChange={(e) => setPassInput(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-xl border-2 border-[#dfd3be] bg-white pl-4 pr-12 py-3.5 text-base sm:text-sm focus:outline-none focus:border-[#0d2016]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-[#5b635d] hover:text-[#0d2016] hover:bg-[#f6f1e8] transition-colors cursor-pointer"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <p className="text-[12.5px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="btn-sheen w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#c59f56] hover:bg-[#b58f47] text-[#0d2016] border border-[#e2c68b]/35 py-3.5 text-xs font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer disabled:opacity-70"
            >
              {signingIn && <Loader2 className="w-4 h-4 animate-spin" />}
              {signingIn ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <button
            type="button"
            onClick={onExit}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0d2016] hover:text-[#8b6729] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Website
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f1e8] text-[#1b221e]">
      {/* Top Studio Header */}
      <header className="sticky top-0 z-40 bg-[#0d2016] text-[#f6f1e8] border-b border-[#dfbe78]/30">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-[#f6f1e8] rounded-full px-3 py-1.5">
              <img src={BRAND.logo} alt="Tharwani Parkglen" className="h-6 w-auto" />
            </div>
            <div className="hidden sm:block">
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#dfbe78]">
                Signed in as {authedEmail}
              </div>
              <div className="font-serif text-lg font-bold leading-none">Blog Studio</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#f6f1e8]/25 px-4 py-2 text-xs font-semibold hover:border-[#dfbe78] hover:text-[#dfbe78] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Website</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#143021] border border-[#dfbe78]/35 px-4 py-2 text-xs font-semibold text-[#dfbe78] hover:bg-[#c59f56] hover:text-[#0d2016] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-5 sm:px-8 py-9">
        {/* Heading + Primary CTA */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8b6729]">
              Live Database · Supabase
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0d2016] mt-1">
              Manage Blog Articles
            </h1>
            <p className="text-[13.5px] text-[#4e5852] mt-1">
              Changes published here appear immediately for every visitor on the website.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={loadPosts}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#dfd3be] bg-white px-4 py-2.5 text-xs font-semibold text-[#4e5852] hover:border-[#0d2016] hover:text-[#0d2016] transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingPosts ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={openNew}
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#c59f56] hover:bg-[#b58f47] text-[#0d2016] border border-[#e2c68b]/35 px-6 py-3 text-xs font-bold uppercase tracking-[0.13em] shadow-[0_6px_16px_rgba(0,0,0,0.12)] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Write New Blog
            </button>
          </div>
        </div>

        {dbError && (
          <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-5 py-4 text-sm text-red-800">
            <strong>Database setup needed:</strong> {dbError}. Run{' '}
            <code>supabase/schema.sql</code> once in your Supabase SQL Editor, then click Refresh.
          </div>
        )}

        {/* Stats Strip */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mb-8">
          {[
            { label: 'Total Articles', value: stats.total, accent: 'text-[#0d2016]' },
            { label: 'Published Live', value: stats.published, accent: 'text-[#1e5c2b]' },
            { label: 'Saved Drafts', value: stats.drafts, accent: 'text-[#8b6729]' },
          ].map((st) => (
            <div
              key={st.label}
              className="rounded-2xl bg-white border border-[#dfd3be] p-3.5 sm:p-5 shadow-sm"
            >
              <div className={`font-serif text-2xl sm:text-3xl font-bold tabular-nums ${st.accent}`}>
                {st.value}
              </div>
              <div className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#5b635d] font-bold mt-1 leading-tight">
                {st.label}
              </div>
            </div>
          ))}
        </div>

        {/* Search & Status Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#5b635d] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, category, or excerpt..."
              className="w-full rounded-full border border-[#dfd3be] bg-white pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#0d2016]"
            />
          </div>

          <div className="flex items-center gap-2">
            {(['all', 'published', 'draft'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  filter === tab
                    ? 'bg-[#0d2016] text-[#dfbe78]'
                    : 'bg-white text-[#4e5852] border border-[#dfd3be] hover:border-[#0d2016]/40'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Blog List Cards */}
        {loadingPosts ? (
          <div className="rounded-3xl bg-white border border-[#dfd3be] p-12 text-center text-[#5b635d]">
            <Loader2 className="w-7 h-7 animate-spin mx-auto mb-2 text-[#0d2016]" />
            Loading articles...
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#dfd3be] p-12 text-center">
            <FileText className="w-10 h-10 text-[#c59f56] mx-auto mb-3" />
            <h3 className="font-serif text-xl font-bold text-[#0d2016]">No matching blogs</h3>
            <p className="text-sm text-[#5b635d] mt-1">
              Click “Write New Blog” to publish your first article.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPosts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04, duration: 0.35, ease: EASE_LUXURY }}
                className="rounded-2xl bg-white border border-[#dfd3be] hover:border-[#c5a059] p-4 sm:p-5 shadow-sm flex flex-col md:flex-row md:items-center gap-5 transition-colors"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full md:w-44 aspect-[16/10] rounded-xl object-cover shrink-0 bg-[#0d2016]"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] ${
                        post.status === 'published'
                          ? 'bg-[#e6f3e8] text-[#1a5624] border border-[#b9dec0]'
                          : 'bg-[#f8efe0] text-[#8b6729] border border-[#e3cca1]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          post.status === 'published' ? 'bg-[#1a5624]' : 'bg-[#8b6729]'
                        }`}
                      />
                      {post.status}
                    </span>
                    <span className="rounded-full bg-[#f6f1e8] text-[#0d2016] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em]">
                      {post.category}
                    </span>
                    <span className="text-[11.5px] text-[#5b635d] inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#8b6729]" />
                      {post.date}
                    </span>
                    <span className="text-[11.5px] text-[#5b635d] inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#8b6729]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-[18px] sm:text-[19px] font-bold text-[#0d2016] leading-snug break-words sm:truncate">
                    {post.title}
                  </h3>
                  <p className="text-[13px] text-[#4e5852] line-clamp-2 mt-1">{post.excerpt}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(post)}
                    className="rounded-full border border-[#dfd3be] bg-[#fcf9f4] px-3.5 py-2 text-[11.5px] font-bold text-[#0d2016] hover:border-[#0d2016] transition-colors cursor-pointer"
                  >
                    {post.status === 'published' ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(post)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0d2016] text-[#dfbe78] px-4 py-2 text-[11.5px] font-bold hover:bg-[#143021] transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  {confirmDeleteId === post.id ? (
                    <button
                      type="button"
                      onClick={() => handleDelete(post.id)}
                      className="rounded-full bg-red-700 text-white px-3.5 py-2 text-[11.5px] font-bold cursor-pointer"
                    >
                      Confirm Delete
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(post.id)}
                      aria-label="Delete blog"
                      className="w-9 h-9 rounded-full border border-red-200 text-red-700 hover:bg-red-50 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {/* Blog Editor Slide-Over Modal */}
      <AnimatePresence>
        {editing && (
          <div className="fixed inset-0 z-[90] flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditing(null)}
              className="absolute inset-0 bg-[#08150e]/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: EASE_LUXURY }}
              data-lenis-prevent
              className="relative w-full max-w-4xl bg-[#fcf9f4] h-full flex flex-col shadow-2xl border-l-2 border-[#dfbe78]/40"
            >
              {/* Editor Top Bar */}
              <div className="px-3.5 sm:px-6 py-3 sm:py-4 bg-[#0d2016] text-[#f6f1e8] flex items-center justify-between gap-2.5 sm:gap-4 shrink-0">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => setEditing(null)}
                    className="w-9 h-9 shrink-0 rounded-full border border-[#f6f1e8]/25 flex items-center justify-center hover:border-[#dfbe78] hover:text-[#dfbe78] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="min-w-0">
                    <div className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#dfbe78]">
                      {posts.some((p) => p.id === editing.id) ? 'Edit Article' : 'New Article'}
                    </div>
                    <div className="font-serif text-[15px] sm:text-lg font-bold leading-tight truncate">
                      {editing.title || 'Untitled Blog Post'}
                    </div>
                  </div>
                </div>

                {/* Write / Preview Tabs */}
                <div className="flex items-center gap-1 rounded-full bg-[#143021] p-1 border border-[#f6f1e8]/15 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditorTab('write')}
                    className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 sm:gap-1.5 ${
                      editorTab === 'write'
                        ? 'bg-[#c59f56] text-[#0d2016]'
                        : 'text-[#f6f1e8]/80 hover:text-[#dfbe78]'
                    }`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Write
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditorTab('preview')}
                    className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 sm:gap-1.5 ${
                      editorTab === 'preview'
                        ? 'bg-[#c59f56] text-[#0d2016]'
                        : 'text-[#f6f1e8]/80 hover:text-[#dfbe78]'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Preview
                  </button>
                </div>
              </div>

              {/* Editor Body */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-5 sm:space-y-6">
                {editorTab === 'write' ? (
                  <>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] uppercase tracking-[0.16em] font-bold text-[#0d2016] mb-1.5">
                          Blog Title *
                        </label>
                        <input
                          type="text"
                          value={editing.title}
                          onChange={(e) => {
                            const title = e.target.value;
                            setEditing({ ...editing, title, slug: slugify(title) });
                          }}
                          placeholder="e.g. Top 5 Reasons Families Prefer Khadakpada, Kalyan West"
                          className="w-full rounded-xl border-2 border-[#dfd3be] bg-white px-4 py-3 text-[15px] font-semibold focus:outline-none focus:border-[#0d2016]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.16em] font-bold text-[#0d2016] mb-1.5">
                          URL Slug
                        </label>
                        <input
                          type="text"
                          value={editing.slug}
                          onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                          placeholder="auto-generated-from-title"
                          className="w-full rounded-xl border border-[#dfd3be] bg-white px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-[#0d2016]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] uppercase tracking-[0.16em] font-bold text-[#0d2016] mb-1.5">
                            Category
                          </label>
                          <select
                            value={editing.category}
                            onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                            className="w-full rounded-xl border border-[#dfd3be] bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-[#0d2016]"
                          >
                            {BLOG_CATEGORIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] uppercase tracking-[0.16em] font-bold text-[#0d2016] mb-1.5">
                            Date
                          </label>
                          <input
                            type="text"
                            value={editing.date}
                            onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                            className="w-full rounded-xl border border-[#dfd3be] bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-[#0d2016]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Cover Image Picker */}
                    <div className="rounded-2xl bg-white border border-[#dfd3be] p-5">
                      <label className="block text-[11px] uppercase tracking-[0.16em] font-bold text-[#0d2016] mb-3">
                        Cover Image
                      </label>
                      <div className="grid sm:grid-cols-12 gap-4 items-start">
                        <div className="sm:col-span-5 aspect-[16/10] rounded-xl overflow-hidden bg-[#0d2016] border border-[#dfd3be]">
                          <img
                            src={editing.image}
                            alt="Cover preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="sm:col-span-7 space-y-3">
                          <div className="flex flex-wrap gap-2">
                            <label className="inline-flex items-center gap-1.5 rounded-full bg-[#0d2016] text-[#dfbe78] px-4 py-2 text-xs font-bold cursor-pointer hover:bg-[#143021]">
                              {uploadingImage ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <ImagePlus className="w-3.5 h-3.5" />
                              )}
                              {uploadingImage ? 'Uploading...' : 'Upload Image'}
                              <input
                                type="file"
                                accept="image/*"
                                disabled={uploadingImage}
                                onChange={handleImageUpload}
                                className="hidden"
                              />
                            </label>
                            <input
                              type="url"
                              value={editing.image}
                              onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                              placeholder="Or paste image URL..."
                              className="flex-1 min-w-[180px] rounded-full border border-[#dfd3be] bg-[#fcf9f4] px-4 py-1.5 text-xs focus:outline-none focus:border-[#0d2016]"
                            />
                          </div>
                          <div>
                            <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#5b635d] block mb-1.5">
                              Quick Estate Presets
                            </span>
                            <div className="grid grid-cols-3 gap-2">
                              {COVER_PRESETS.map((pr) => (
                                <button
                                  key={pr.src}
                                  type="button"
                                  onClick={() => setEditing({ ...editing, image: pr.src })}
                                  className={`relative aspect-[16/10] rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                                    editing.image === pr.src
                                      ? 'border-[#c59f56] ring-2 ring-[#c59f56]/35'
                                      : 'border-transparent hover:border-[#0d2016]/30'
                                  }`}
                                  title={pr.label}
                                >
                                  <img
                                    src={pr.src}
                                    alt={pr.label}
                                    className="w-full h-full object-cover"
                                  />
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Excerpt */}
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.16em] font-bold text-[#0d2016] mb-1.5">
                        Short Excerpt (shown on blog card)
                      </label>
                      <textarea
                        rows={2}
                        value={editing.excerpt}
                        onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
                        placeholder="A compelling 1–2 sentence summary..."
                        className="w-full rounded-xl border border-[#dfd3be] bg-white px-4 py-3 text-sm leading-relaxed focus:outline-none focus:border-[#0d2016]"
                      />
                    </div>

                    {/* Content Blocks */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] uppercase tracking-[0.16em] font-bold text-[#0d2016]">
                          Article Content Blocks
                        </label>
                        <button
                          type="button"
                          onClick={addSection}
                          className="inline-flex items-center gap-1 rounded-full bg-[#efe8da] text-[#0d2016] px-3.5 py-1.5 text-xs font-bold hover:bg-[#c59f56] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add Section
                        </button>
                      </div>

                      {editing.sections.map((sec, sIdx) => (
                        <div
                          key={sIdx}
                          className="rounded-2xl bg-white border border-[#dfd3be] p-5 space-y-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#8b6729]">
                              Section 0{sIdx + 1}
                            </span>
                            {editing.sections.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeSection(sIdx)}
                                className="text-xs font-semibold text-red-700 hover:underline cursor-pointer"
                              >
                                Remove
                              </button>
                            )}
                          </div>

                          <input
                            type="text"
                            value={sec.heading || ''}
                            onChange={(e) => updateSection(sIdx, { heading: e.target.value })}
                            placeholder="Subheading (optional)"
                            className="w-full rounded-xl border border-[#dfd3be] bg-[#fcf9f4] px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#0d2016]"
                          />

                          <textarea
                            rows={4}
                            value={(sec.paragraphs || []).join('\n\n')}
                            onChange={(e) =>
                              updateSection(sIdx, {
                                paragraphs: e.target.value.split(/\n{2,}/),
                              })
                            }
                            placeholder="Write paragraph(s) here. Press Enter twice for a new paragraph..."
                            className="w-full rounded-xl border border-[#dfd3be] bg-[#fcf9f4] px-3.5 py-2.5 text-sm leading-relaxed focus:outline-none focus:border-[#0d2016]"
                          />

                          <textarea
                            rows={3}
                            value={(sec.bullets || []).join('\n')}
                            onChange={(e) =>
                              updateSection(sIdx, {
                                bullets: e.target.value.split('\n'),
                              })
                            }
                            placeholder="Optional bullet points (one per line)..."
                            className="w-full rounded-xl border border-[#dfd3be] bg-[#fcf9f4] px-3.5 py-2.5 text-sm leading-relaxed focus:outline-none focus:border-[#0d2016]"
                          />
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="rounded-3xl overflow-hidden bg-white border border-[#dfd3be] shadow-md">
                    <div className="relative aspect-[21/9] min-h-[180px] bg-[#0d2016]">
                      <img
                        src={editing.image}
                        alt={editing.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08150e]/85 via-[#08150e]/20 to-transparent" />
                      <div className="absolute bottom-5 left-6 right-6">
                        <span className="inline-block rounded-full bg-[#c59f56] text-[#0d2016] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
                          {editing.category}
                        </span>
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#f6f1e8]">
                          {editing.title || 'Untitled Blog Post'}
                        </h3>
                      </div>
                    </div>
                    <div className="p-6 sm:p-8 space-y-5 text-[15px] leading-[1.78] text-[#4e5852]">
                      <div className="flex items-center gap-4 text-xs font-semibold text-[#5b635d] pb-4 border-b border-[#dfd3be]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#8b6729]" />
                          {editing.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#8b6729]" />
                          {estimateReadTime(editing)}
                        </span>
                      </div>
                      {editing.sections.map((s, i) => (
                        <div key={i} className="space-y-2.5">
                          {s.heading && (
                            <h4 className="font-serif text-xl font-bold text-[#0d2016]">
                              {s.heading}
                            </h4>
                          )}
                          {(s.paragraphs || []).filter(Boolean).map((p, pi) => (
                            <p key={pi}>{p}</p>
                          ))}
                          {(s.bullets || []).filter(Boolean).length > 0 && (
                            <ul className="space-y-1.5 pl-1">
                              {(s.bullets || []).filter(Boolean).map((b, bi) => (
                                <li key={bi} className="flex items-start gap-2.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#c59f56] mt-2.5 shrink-0" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Editor Footer Action Bar */}
              <div className="px-4 sm:px-6 pt-3 sm:pt-4 pb-[max(0.9rem,env(safe-area-inset-bottom))] bg-white border-t border-[#dfd3be] flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 shrink-0">
                <span className="text-[11.5px] sm:text-xs text-[#5b635d] font-medium text-center sm:text-left">
                  Estimated read time: <strong>{estimateReadTime(editing)}</strong>
                </span>
                <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 sm:gap-2.5">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => persistPost('draft')}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0d2016]/25 bg-[#fcf9f4] px-4 sm:px-5 py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.11em] sm:tracking-[0.12em] text-[#0d2016] hover:bg-[#efe8da] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Draft
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => persistPost('published')}
                    className="btn-sheen inline-flex items-center justify-center gap-1.5 rounded-full bg-[#c59f56] hover:bg-[#b58f47] text-[#0d2016] border border-[#e2c68b]/35 px-4 sm:px-6 py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.11em] sm:tracking-[0.13em] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {saving ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    {saving ? 'Publishing...' : 'Publish Live'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] rounded-full bg-[#0d2016] text-[#f6f1e8] border border-[#dfbe78]/50 px-5 py-2.5 text-xs font-bold shadow-2xl flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-[#dfbe78]" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
