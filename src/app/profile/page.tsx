"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase.config';
import { signOut } from "firebase/auth";

export default function ProfilePage() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      // Step 1: Firebase Logout
      await signOut(auth);
      
      // Step 2: Clear Session for Navbar
      localStorage.removeItem('user_session');
      
      // Step 3: Redirect to Home
      router.push('/');
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT SIDEBAR: ID CARD */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-white p-12 rounded-[56px] border border-gray-100 bento-shadow text-center">
            <div className="relative w-40 h-40 mx-auto mb-8">
              <div className="w-full h-full bg-gray-50 border border-gray-100 rounded-[48px] flex items-center justify-center text-5xl font-bold text-gray-300 shadow-inner">
                AK
              </div>
              <div className="absolute -bottom-2 -right-2 bg-[#14B8A6] text-white p-4 rounded-2xl shadow-2xl shadow-[#14B8A6]/40 border-4 border-white">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse shadow-[0_0_10px_#fff]"></div>
              </div>
            </div>
            
            <h2 className="text-4xl font-bold tracking-tighter text-[#112620]">Muhammad</h2>
            <p className="text-[#14B8A6] font-bold text-[10px] uppercase tracking-[0.3em] mt-3 mb-10">Top Verified Mentor</p>
            
            <div className="flex flex-wrap justify-center gap-3 mb-10">
               <ProfileBadge text="🏆 Pro Helper" />
               <Badge text="⚡ Fast" />
               <Badge text="🌟 5.0" />
            </div>

            {/* LOGOUT BUTTON - Integrated into sidebar */}
            <button 
              onClick={handleLogout}
              className="w-full py-4 bg-red-50 text-red-500 rounded-3xl text-[10px] font-bold uppercase tracking-widest hover:bg-red-100 transition-all border border-red-100/50 shadow-sm shadow-red-500/5"
            >
              Logout from session
            </button>
          </div>

          {/* Trust Score Card */}
          <div className="bg-[#112620] p-12 rounded-[56px] text-white relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-[10px] font-bold tracking-[0.3em] text-[#14B8A6] uppercase mb-4">Calculated Trust Score</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-8xl font-bold tracking-tighter">98</h3>
                <span className="text-3xl font-bold text-[#14B8A6]">%</span>
              </div>
              <p className="text-sm text-gray-400 mt-6 leading-relaxed font-medium">
                Your trust score is based on response speed, successful resolutions, and community peer reviews.
              </p>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#14B8A6]/20 blur-[80px] rounded-full"></div>
          </div>
        </div>

        {/* RIGHT SECTION: ACTIVITY & HISTORY */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <div className="bg-white p-10 lg:p-14 rounded-[56px] border border-gray-100 bento-shadow">
            <div className="flex justify-between items-end mb-12">
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-[#14B8A6] tracking-[0.3em] uppercase">Platform Impact</p>
                <h3 className="text-5xl font-bold tracking-tighter text-[#112620]">Activity History</h3>
              </div>
              <button className="text-[10px] font-bold text-gray-300 uppercase tracking-widest hover:text-[#14B8A6] transition-colors border-b border-transparent hover:border-[#14B8A6] pb-1">
                View All
              </button>
            </div>

            <div className="space-y-2">
              <HistoryRow 
                date="Today" 
                action="Solved 'Portfolio CSS Issues'" 
                detail="Helped Hassan Ali with responsive grid layout." 
                points="+15" 
              />
              <HistoryRow 
                date="Yesterday" 
                action="Offered help to new student" 
                detail="Mentorship session on React State Management." 
                points="+5" 
              />
              <HistoryRow 
                date="12 April" 
                action="Earned 'Fast Responder' Badge" 
                detail="Maintained sub-10 minute response time for 7 days." 
                points="+50" 
                highlight
              />
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}

/* --- UI HELPERS --- */

function ProfileBadge({ text }: { text: string }) {
  return (
    <span className="bg-[#112620] text-white px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-[#112620]/10">
      {text}
    </span>
  );
}

function Badge({ text }: { text: string }) {
  return (
    <span className="bg-gray-50 border border-gray-100 text-gray-400 px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
      {text}
    </span>
  );
}

function HistoryRow({ date, action, detail, points, highlight }: any) {
  return (
    <div className={`flex items-start justify-between py-8 px-6 rounded-[32px] transition-all duration-300 group ${highlight ? 'bg-[#14B8A6]/5 border border-[#14B8A6]/10' : 'hover:bg-gray-50/50'}`}>
      <div className="space-y-2">
        <p className="text-[9px] font-bold text-gray-300 uppercase tracking-[0.3em]">{date}</p>
        <p className="font-bold text-2xl text-[#112620] tracking-tight group-hover:text-[#14B8A6] transition-colors">
          {action}
        </p>
        <p className="text-sm text-gray-500 font-medium max-w-md">{detail}</p>
      </div>
      <div className="text-right">
        <span className={`text-2xl font-bold tracking-tighter ${highlight ? 'text-[#14B8A6]' : 'text-[#112620]'}`}>
          {points}
        </span>
        <p className="text-[9px] font-bold text-gray-300 uppercase tracking-widest mt-1">Points</p>
      </div>
    </div>
  );
}