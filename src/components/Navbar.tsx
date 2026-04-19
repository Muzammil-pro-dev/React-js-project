"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase.config';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user || pathname.includes('/dashboard')) {
        setIsLoggedIn(true);
        localStorage.setItem('user_session', 'true');
      } else {
        const session = localStorage.getItem('user_session');
        if (!session) setIsLoggedIn(false);
      }
    });

    return () => unsubscribe();
  }, [pathname]);

  if (!mounted) return null;

  return (
    <nav className="w-full bg-[#F5F1E9]/80 backdrop-blur-md sticky top-0 z-50 py-4">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3 cursor-pointer">
          <div className="w-9 h-9 bg-[#14B8A6] rounded-xl flex items-center justify-center text-white font-black text-lg">H</div>
          <span className="font-bold tracking-tight text-[#112620] text-lg">HelpHub AI</span>
        </Link>

        {/* DYNAMIC MENU CENTER */}
        <div className="hidden md:flex items-center gap-1 bg-white/40 p-1 rounded-full border border-gray-200/50 backdrop-blur-sm">
          {isLoggedIn ? (
            <>
              <NavTab href="/dashboard" active={pathname === '/dashboard'}>Dashboard</NavTab>
              <NavTab href="/explore" active={pathname === '/explore'}>Explore</NavTab>
              <NavTab href="/create" active={pathname === '/create'}>Create Request</NavTab>
              <NavTab href="/messages" active={pathname === '/messages'}>Messages</NavTab>
              <NavTab href="/profile" active={pathname === '/profile'}>Profile</NavTab>
            </>
          ) : (
            <>
              <NavTab href="/" active={pathname === '/'}>Home</NavTab>
              <NavTab href="/explore" active={pathname === '/explore'}>Explore</NavTab>
              <NavTab href="/leaderboard" active={pathname === '/leaderboard'}>Leaderboard</NavTab>
              <NavTab href="/ai-center" active={pathname === '/ai-center'}>AI Center</NavTab>
            </>
          )}
        </div>

        {/* RIGHT SIDE ACTIONS */}
        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <>
              {/* Notifications Button - Updated Style based on image_1aab2a.png */}
              <button 
                onClick={() => router.push('/notifications')}
                className={`px-8 py-3 rounded-full border border-gray-100 text-[11px] font-bold shadow-sm transition-all active:scale-95 cursor-pointer ${
                  pathname === '/notifications' 
                  ? 'bg-[#DDE5E2] text-[#112620]' 
                  : 'bg-white text-[#6B7280] hover:bg-gray-50'
                }`}
              >
                Notifications
              </button>

              {/* Open AI Center Button */}
              <button 
                onClick={() => router.push('/ai-center')}
                className="px-8 py-4 bg-[#14B8A6] text-white rounded-full text-[11px] font-bold shadow-lg shadow-[#14B8A6]/20 hover:brightness-105 transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                Open AI Center
              </button>
            </>
          ) : (
            <>
              {/* Updated Live Community Signals as a Button linked to notifications */}
              <button 
                onClick={() => router.push('/notifications')}
                className="hidden lg:block group"
              >
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] px-4 group-hover:text-[#112620] transition-colors cursor-pointer">
                  Live community signals
                </span>
              </button>

              {/* Join the platform - Style based on image_1b84a8.png */}
              <Link href="/login" className="px-8 py-4 bg-[#14B8A6] text-white rounded-full text-xs font-bold shadow-lg shadow-[#14B8A6]/20 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer">
                Join the platform
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  );
}

function NavTab({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link 
      href={href} 
      className={`px-5 py-2 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
        active 
        ? 'bg-[#DDE5E2] text-[#112620] shadow-sm' 
        : 'text-gray-400 hover:text-[#112620]'
      }`}
    >
      {children}
    </Link>
  );
}