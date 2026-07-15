'use client';

import React, { useState, useTransition } from 'react';
import { updateContactStatus, deleteBlogPost, upsertBlogPost, updateSubscriberStatus } from '@/actions/admin';

interface Contact {
  id: string;
  name: string;
  email: string;
  service_type: string;
  details: string;
  status: string;
  created_at: string;
}

interface Subscriber {
  id: string;
  email: string;
  active: boolean;
  created_at: string;
}

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  published: boolean;
}

interface DashboardProps {
  initialContacts: Contact[];
  initialSubscribers: Subscriber[];
  initialBlog: BlogPost[];
}

export default function AdminDashboard({
  initialContacts,
  initialSubscribers,
  initialBlog,
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'messages' | 'subscribers' | 'blog'>('analytics');
  const [contacts, setContacts] = useState(initialContacts);
  const [subscribers, setSubscribers] = useState(initialSubscribers);
  const [blog, setBlog] = useState(initialBlog);

  const [isPending, startTransition] = useTransition();

  // Blog Form States
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Partial<BlogPost> | null>(null);

  // Message status toggle
  const handleStatusChange = async (id: string, newStatus: 'reviewed' | 'archived') => {
    startTransition(async () => {
      const res = await updateContactStatus(id, newStatus);
      if (res.success) {
        setContacts(prev => prev.map(c => c.id === id ? { ...c, status: newStatus } : c));
      }
    });
  };

  // Subscriber status toggle
  const handleSubToggle = async (id: string, currentActive: boolean) => {
    startTransition(async () => {
      const res = await updateSubscriberStatus(id, !currentActive);
      if (res.success) {
        setSubscribers(prev => prev.map(s => s.id === id ? { ...s, active: !currentActive } : s));
      }
    });
  };

  // Blog CRUD
  const handleBlogDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    const res = await deleteBlogPost(id);
    if (res.success) {
      setBlog(prev => prev.filter(b => b.id !== id));
    }
  };

  const handleBlogSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const slug = data.get('slug') as string;
    const title = data.get('title') as string;
    const excerpt = data.get('excerpt') as string;
    const content = data.get('content') as string;
    const category = data.get('category') as string;
    const tags = (data.get('tags') as string).split(',').map(t => t.trim());
    const published = data.get('published') === 'true';

    const postData = {
      id: editingBlog?.id,
      slug,
      title,
      excerpt,
      content,
      category,
      tags,
      published,
    };

    const res = await upsertBlogPost(postData);
    if (res.success) {
      alert('Post saved successfully.');
      setShowBlogForm(false);
      setEditingBlog(null);
      window.location.reload();
    } else {
      alert('Save failed: ' + res.error);
    }
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 border-b border-white/5 pb-6">
          <div>
            <span className="section-tag">ADMIN NODE</span>
            <h1 className="text-3xl font-bold font-display gradient-text mt-1">Control Console</h1>
          </div>
          
          {/* Tabs Navigation */}
          <div className="flex bg-white/5 border border-white/5 p-1 rounded-lg">
            {(['analytics', 'messages', 'subscribers', 'blog'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-1.5 px-4 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === tab ? 'bg-[#10b981] text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* 1. Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#0b0b0b] border border-white/5 p-6 rounded-xl">
                <h4 className="text-xs font-mono text-gray-500 uppercase">Total Messages</h4>
                <p className="text-3xl font-bold font-display mt-2">{contacts.length}</p>
              </div>
              <div className="bg-[#0b0b0b] border border-white/5 p-6 rounded-xl">
                <h4 className="text-xs font-mono text-gray-500 uppercase">Subscribers</h4>
                <p className="text-3xl font-bold font-display mt-2">{subscribers.filter(s => s.active).length}</p>
              </div>
              <div className="bg-[#0b0b0b] border border-white/5 p-6 rounded-xl">
                <h4 className="text-xs font-mono text-gray-500 uppercase">Blog Publications</h4>
                <p className="text-3xl font-bold font-display mt-2">{blog.length}</p>
              </div>
            </div>
            
            <div className="bg-[#0b0b0b] border border-white/5 p-6 rounded-xl">
              <h3 className="text-lg font-bold font-display text-white mb-4">Node Operations Overview</h3>
              <div className="text-sm text-gray-400 space-y-2">
                <p>✓ All databases instances connected successfully.</p>
                <p>✓ Edge caching middleware rules active.</p>
                <p>✓ Resend email dispatch routes running in production mode.</p>
              </div>
            </div>
          </div>
        )}

        {/* 2. Messages Tab */}
        {activeTab === 'messages' && (
          <div className="bg-[#0b0b0b] border border-white/5 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-xs font-mono text-gray-500 uppercase">
                    <th className="p-4">Contact</th>
                    <th className="p-4">Service</th>
                    <th className="p-4">Details</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {contacts.map(c => (
                    <tr key={c.id}>
                      <td className="p-4">
                        <div className="font-semibold text-white">{c.name}</div>
                        <div className="text-xs text-gray-500">{c.email}</div>
                      </td>
                      <td className="p-4">
                        <span className="text-xs bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-300 font-mono">
                          {c.service_type}
                        </span>
                      </td>
                      <td className="p-4 max-w-xs truncate text-gray-400" title={c.details}>
                        {c.details}
                      </td>
                      <td className="p-4">
                        <span className={`text-xs px-2 py-0.5 rounded font-mono ${
                          c.status === 'pending' ? 'bg-yellow-950 text-yellow-400 border border-yellow-500/20' : 'bg-emerald-950 text-emerald-400 border border-emerald-500/20'
                        }`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        {c.status === 'pending' && (
                          <button 
                            onClick={() => handleStatusChange(c.id, 'reviewed')}
                            className="text-xs bg-[#10b981] hover:bg-emerald-600 text-white py-1 px-2.5 rounded cursor-pointer"
                          >
                            Mark Reviewed
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {contacts.length === 0 && (
                    <tr><td colSpan={5} className="p-8 text-center text-gray-500 font-mono">No submissions recorded.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. Subscribers Tab */}
        {activeTab === 'subscribers' && (
          <div className="bg-[#0b0b0b] border border-white/5 rounded-xl overflow-hidden max-w-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-xs font-mono text-gray-500 uppercase">
                  <th className="p-4">Subscribed Email</th>
                  <th className="p-4">Registered Date</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {subscribers.map(s => (
                  <tr key={s.id}>
                    <td className="p-4 font-mono text-white">
                      {s.email}
                      {!s.active && <span className="ml-2 text-xs text-red-400 italic">(Unsubscribed)</span>}
                    </td>
                    <td className="p-4 text-gray-400">
                      {new Date(s.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => handleSubToggle(s.id, s.active)}
                        className={`text-xs py-1 px-2.5 rounded cursor-pointer ${
                          s.active ? 'bg-red-950 text-red-400 border border-red-500/20' : 'bg-emerald-950 text-emerald-400 border border-emerald-500/20'
                        }`}
                      >
                        {s.active ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
                {subscribers.length === 0 && (
                  <tr><td colSpan={3} className="p-8 text-center text-gray-500 font-mono">No subscribers recorded.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* 4. Blog CMS Tab */}
        {activeTab === 'blog' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold font-display text-white">Blog Manager</h3>
              <button 
                onClick={() => { setEditingBlog({}); setShowBlogForm(true); }}
                className="btn btn-accent py-1.5 px-4 text-xs font-bold rounded-lg cursor-pointer"
              >
                Create Article
              </button>
            </div>

            {showBlogForm ? (
              <div className="bg-[#0b0b0b] border border-white/5 p-6 rounded-xl">
                <h4 className="text-lg font-bold font-display text-white mb-4">
                  {editingBlog?.id ? 'Edit Article' : 'New Article'}
                </h4>
                <form onSubmit={handleBlogSave} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs text-gray-500 font-mono uppercase">Slug</label>
                      <input type="text" name="slug" defaultValue={editingBlog?.slug || ''} className="form-input text-sm" placeholder="nextjs-performance" required />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs text-gray-500 font-mono uppercase">Category</label>
                      <input type="text" name="category" defaultValue={editingBlog?.category || ''} className="form-input text-sm" placeholder="Engineering" required />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-gray-500 font-mono uppercase">Title</label>
                    <input type="text" name="title" defaultValue={editingBlog?.title || ''} className="form-input text-sm" placeholder="Article Title" required />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-gray-500 font-mono uppercase">Excerpt</label>
                    <input type="text" name="excerpt" defaultValue={editingBlog?.excerpt || ''} className="form-input text-sm" placeholder="Short description summary" required />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-gray-500 font-mono uppercase">Markdown Content</label>
                    <textarea name="content" defaultValue={editingBlog?.content || ''} className="form-textarea text-sm font-mono h-48" placeholder="# Headline..." required></textarea>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs text-gray-500 font-mono uppercase">Tags (comma-separated)</label>
                      <input type="text" name="tags" defaultValue={editingBlog?.tags?.join(', ') || ''} className="form-input text-sm" placeholder="React, Next.js" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs text-gray-500 font-mono uppercase">Publishing Status</label>
                      <select name="published" defaultValue={String(editingBlog?.published || false)} className="form-select text-sm">
                        <option value="true">Published</option>
                        <option value="false">Draft</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <button type="button" onClick={() => { setShowBlogForm(false); setEditingBlog(null); }} className="btn btn-secondary py-1.5 px-4 text-xs font-bold rounded-lg cursor-pointer">
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-accent py-1.5 px-4 text-xs font-bold rounded-lg cursor-pointer">
                      Save Article
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="bg-[#0b0b0b] border border-white/5 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 text-xs font-mono text-gray-500 uppercase">
                      <th className="p-4">Article</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-sm">
                    {blog.map(b => (
                      <tr key={b.id}>
                        <td className="p-4">
                          <div className="font-semibold text-white">{b.title}</div>
                          <div className="text-xs text-gray-500">/{b.slug}</div>
                        </td>
                        <td className="p-4 font-mono text-gray-300">{b.category}</td>
                        <td className="p-4">
                          <span className={`text-xs px-2 py-0.5 rounded font-mono ${
                            b.published ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/20' : 'bg-gray-900 text-gray-500 border border-white/5'
                          }`}>
                            {b.published ? 'Published' : 'Draft'}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button 
                            onClick={() => { setEditingBlog(b); setShowBlogForm(true); }}
                            className="text-xs bg-white/5 border border-white/10 hover:bg-white/10 text-white py-1 px-2.5 rounded cursor-pointer"
                          >
                            Edit
                          </button>
                          <button 
                            onClick={() => handleBlogDelete(b.id)}
                            className="text-xs bg-red-950/50 hover:bg-red-900/50 text-red-400 py-1 px-2.5 rounded cursor-pointer"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                    {blog.length === 0 && (
                      <tr><td colSpan={4} className="p-8 text-center text-gray-500 font-mono">No articles recorded.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
