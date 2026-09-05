import React from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import AdminDashboard from '@/components/AdminDashboard';

export const revalidate = 0; // Disable caching for the Admin dashboard to show fresh data

export default async function AdminPage() {
  const supabase = await createClient();

  if (!supabase) {
    redirect('/auth/login');
  }

  // double check auth session
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    redirect('/auth/login');
  }

  // Load Admin Data from PostgreSQL Tables
  let contacts = [];
  let subscribers = [];
  let blog = [];

  try {
    // 1. Fetch Contacts
    const { data: dbContacts } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false });
    if (dbContacts) contacts = dbContacts;

    // 2. Fetch Subscribers
    const { data: dbSubscribers } = await supabase
      .from('newsletter')
      .select('*')
      .order('created_at', { ascending: false });
    if (dbSubscribers) subscribers = dbSubscribers;

    // 3. Fetch Blog Posts
    const { data: dbBlog } = await supabase
      .from('blog')
      .select('*')
      .order('created_at', { ascending: false });
    if (dbBlog) blog = dbBlog;

  } catch (error) {
    console.error('Admin panel database load failure:', error);
  }

  return (
    <AdminDashboard 
      initialContacts={contacts}
      initialSubscribers={subscribers}
      initialBlog={blog}
    />
  );
}
