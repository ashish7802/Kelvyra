'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { createClientBrowser } from '@/lib/supabase/client';
import { User } from '@supabase/supabase-js';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const supabase = useMemo(() => createClientBrowser(), []);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  const openInquiryModal = (e: React.MouseEvent) => {
    e.preventDefault();
    // Dispatch custom event to open the unified Inquiry Modal
    window.dispatchEvent(new CustomEvent('open-inquiry-modal'));
  };

  return (
    <header className="header">
      <div className="container header-container">
        <Link href="/" className="logo" aria-label="Kelvyra Home">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
            <path d="M25 15V85M25 50L65 15M35 42L75 85" stroke="url(#logo-grad)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>KELVYRA</span>
        </Link>

        {/* Navigation Menu */}
        <nav aria-label="Main Navigation">
          <ul className="nav-menu">
            <li 
              className="nav-item"
              onMouseEnter={() => setIsMegaOpen(true)}
              onMouseLeave={() => setIsMegaOpen(false)}
            >
              <button className="nav-link bg-transparent border-none focus:outline-none" aria-haspopup="true">
                Services
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
              </button>
              
              <AnimatePresence>
                {isMegaOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="mega-menu"
                  >
                    <div>
                      <h3 className="mega-col-title">Frontend Engineering</h3>
                      <ul className="mega-list">
                        <li className="mega-item">
                          <Link href="/services/custom-web-development">
                            <span className="mega-item-title">Custom Web Apps</span>
                            <span className="mega-item-desc">Interactive Single-Page Applications via Next.js and React.</span>
                          </Link>
                        </li>
                        <li className="mega-item">
                          <Link href="/services/webgl-3d-experiences">
                            <span className="mega-item-title">3D Immersive Design</span>
                            <span className="mega-item-desc">High performance Three.js and dynamic WebGL shaders.</span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="mega-col-title">Core Systems</h3>
                      <ul className="mega-list">
                        <li className="mega-item">
                          <Link href="/services/backend-architecture">
                            <span className="mega-item-title">Backend Architecture</span>
                            <span className="mega-item-desc">Reliable, scalable databases and FastAPI/Node services.</span>
                          </Link>
                        </li>
                        <li className="mega-item">
                          <Link href="/services/infrastructure-devops">
                            <span className="mega-item-title">Performance & Cloud</span>
                            <span className="mega-item-desc">Score 100/100 Core Web Vitals and deploy to AWS.</span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
            <li className="nav-item"><Link href="/" className="nav-link">Home</Link></li>
            <li className="nav-item"><Link href="/#why-us" className="nav-link">Why Kelvyra</Link></li>
            <li className="nav-item"><Link href="/#process" className="nav-link">Our Process</Link></li>
            <li className="nav-item"><Link href="/blog" className="nav-link">Blog</Link></li>
            <li className="nav-item"><Link href="/#faq" className="nav-link">FAQ</Link></li>
            <li className="nav-item"><button onClick={openInquiryModal} className="nav-link bg-transparent border-none cursor-pointer">Contact</button></li>
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link href="/admin" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors">
                Dashboard
              </Link>
              <button 
                onClick={handleLogout} 
                className="text-sm font-semibold text-red-400 hover:text-red-300 transition-colors bg-transparent border-none cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <Link href="/auth/login" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors">
              Login
            </Link>
          )}
          <button onClick={openInquiryModal} className="btn btn-secondary py-2 px-4 text-sm font-semibold rounded-lg">
            Start Project
          </button>
        </div>
      </div>
    </header>
  );
}
