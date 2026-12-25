'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import {
  Plus,
  Edit3,
  Trash2,
  ExternalLink,
  X,
  Clock,
  Star,
  FileText,
} from 'lucide-react';
import {
  upsertBlogPost,
  deleteBlogPost,
  type AdminBlogPost,
} from '@/actions/blog';

interface BlogModuleProps {
  initialPosts: AdminBlogPost[];
  notify: (type: 'ok' | 'err', message: string) => void;
}

const INPUT_CLS =
  'w-full px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-white/[0.1] text-sm text-white placeholder:text-[#64748B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]';

const LABEL_CLS =
  'block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5';

const EMPTY_FORM: Partial<AdminBlogPost> = {
  title: '',
  slug: '',
  category: 'Web Development',
  author: 'Ashish Yadav',
  reading_time_mins: 5,
  excerpt: '',
  content: '',
  featured: false,
  published: true,
};

export default function BlogModule({ initialPosts, notify }: BlogModuleProps) {
  const [posts, setPosts] = useState<AdminBlogPost[]>(initialPosts);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<Partial<AdminBlogPost>>(EMPTY_FORM);
  const [isPending, startTransition] = useTransition();

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (post: AdminBlogPost) => {
    setForm(post);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await upsertBlogPost(form);
      if (res.success && res.post) {
        setPosts((prev) => {
          const exists = prev.some(
            (p) => p.id === res.post!.id || p.slug === res.post!.slug
          );
          if (exists) {
            return prev.map((p) =>
              p.id === res.post!.id || p.slug === res.post!.slug ? res.post! : p
            );
          }
          return [res.post!, ...prev];
        });
        setModalOpen(false);
        setForm(EMPTY_FORM);
        notify('ok', res.message);
      } else {
        notify('err', res.message || 'Failed to save blog post.');
      }
    });
  };

  const handleDelete = (post: AdminBlogPost) => {
    if (!confirm(`Delete "${post.title}"?`)) return;
    startTransition(async () => {
      const res = await deleteBlogPost(post.id, post.slug);
      if (res.success) {
        setPosts((prev) => prev.filter((p) => p.id !== post.id));
        notify('ok', res.message);
      } else {
        notify('err', res.message || 'Failed to delete blog post.');
      }
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
          <FileText className="w-4 h-4 text-[#22D3EE]" />
          <span>{posts.length} articles managed</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href="/blog"
            target="_blank"
            className="btn-secondary text-xs py-2 px-3.5"
          >
            <ExternalLink className="w-3.5 h-3.5" /> View Live Blog
          </Link>
          <button
            type="button"
            onClick={openCreate}
            className="btn-primary text-xs py-2 px-4"
          >
            <Plus className="w-3.5 h-3.5" /> New Article
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {posts.map((post) => (
          <div
            key={post.id}
            className="card-studio flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[10px] font-mono uppercase text-[#22D3EE]">
                  {post.category}
                </span>
                <span
                  className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                    post.published
                      ? 'bg-[#10B981]/10 border-[#10B981]/30 text-[#34D399]'
                      : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                  }`}
                >
                  {post.published ? 'Published' : 'Draft'}
                </span>
                {post.featured && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#06B6D4]/15 border border-[#06B6D4]/30 text-[#22D3EE]">
                    <Star className="w-2.5 h-2.5" /> Featured
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-white leading-snug">
                {post.title}
              </h3>
              <p className="text-xs text-[#94A3B8] mt-2 line-clamp-2">
                {post.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-[#64748B] mt-3">
                <span>/{post.slug}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {post.reading_time_mins}m
                </span>
                <span>{post.author || 'Ashish Yadav'}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
              <Link
                href={`/blog/${post.slug}`}
                target="_blank"
                className="text-xs text-[#22D3EE] hover:underline inline-flex items-center gap-1"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Open
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(post)}
                  className="btn-secondary text-xs py-1.5 px-3"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(post)}
                  disabled={isPending}
                  className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                  aria-label={`Delete ${post.title}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0B1120] border border-white/[0.1] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-white">
                {form.id ? 'Edit Article' : 'New Blog Article'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/[0.06]"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className={LABEL_CLS}>Title</label>
                <input
                  required
                  value={form.title || ''}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="How Much Does Website Development Cost in India?"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLS}>Slug (optional)</label>
                  <input
                    value={form.slug || ''}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className={INPUT_CLS}
                    placeholder="auto-generated-from-title"
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Category</label>
                  <input
                    value={form.category || ''}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className={INPUT_CLS}
                    placeholder="Web Development"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLS}>Author</label>
                  <input
                    value={form.author || ''}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                    className={INPUT_CLS}
                    placeholder="Ashish Yadav"
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Reading Time (mins)</label>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={form.reading_time_mins || 5}
                    onChange={(e) =>
                      setForm({ ...form, reading_time_mins: Number(e.target.value) })
                    }
                    className={INPUT_CLS}
                  />
                </div>
              </div>

              <div>
                <label className={LABEL_CLS}>Excerpt (Meta Description)</label>
                <textarea
                  rows={2}
                  required
                  value={form.excerpt || ''}
                  onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="Short summary for blog cards and search snippets."
                />
              </div>

              <div>
                <label className={LABEL_CLS}>Content (Markdown)</label>
                <textarea
                  rows={10}
                  required
                  value={form.content || ''}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className={`${INPUT_CLS} font-mono text-xs`}
                  placeholder="**Short Answer:** ...&#10;&#10;## Heading&#10;Write your article in Markdown..."
                />
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <label className="inline-flex items-center gap-2 text-xs text-[#CBD5E1] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.published ?? true}
                    onChange={(e) =>
                      setForm({ ...form, published: e.target.checked })
                    }
                    className="rounded border-white/20"
                  />
                  Published
                </label>
                <label className="inline-flex items-center gap-2 text-xs text-[#CBD5E1] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(form.featured)}
                    onChange={(e) =>
                      setForm({ ...form, featured: e.target.checked })
                    }
                    className="rounded border-white/20"
                  />
                  Featured Article
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-secondary text-xs py-2 px-4"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="btn-primary text-xs py-2 px-5"
                >
                  {isPending ? 'Saving...' : 'Save Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
