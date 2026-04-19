"use client";
import React, { useEffect, useState } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';
import { db } from '@/lib/firebase.config';
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

export default function ExplorePage() {
  const [dbRequests, setDbRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Real-time Firebase Listener for live posts
  useEffect(() => {
    const q = query(collection(db, "requests"), orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setDbRequests(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F1E9]">
      <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8 space-y-6">
        
        {/* TOP BLACK BANNER */}
        <section className="bg-[#2D3339] p-12 lg:p-16 rounded-[40px] text-white">
          <div className="space-y-4">
            <p className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-50">Explore / Feed</p>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter leading-tight max-w-4xl">
              Browse help requests with filterable community context.
            </h1>
            <p className="text-gray-400 text-sm font-medium">
              Filter by category, urgency, skills, and location to surface the best matches.
            </p>
          </div>
        </section>

        {/* MAIN CONTENT AREA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* SIDEBAR: Refine the feed */}
          <aside className="lg:col-span-4 bg-white p-10 rounded-[40px] space-y-10 shadow-sm border border-gray-100/50 sticky top-24">
            <div>
              <p className="text-[10px] font-bold text-[#14B8A6] tracking-[0.2em] uppercase mb-2">Filters</p>
              <h2 className="text-5xl font-bold tracking-tighter text-[#112620]">Refine the feed</h2>
            </div>

            <div className="space-y-8">
              <FilterItem label="Category" placeholder="All categories" isSelect />
              <FilterItem label="Urgency" placeholder="All urgency levels" isSelect />
              <FilterItem label="Skills" placeholder="React, Figma, Git/GitHub" />
              <FilterItem label="Location" placeholder="Karachi, Lahore, Remote" />
            </div>
          </aside>

          {/* FEED: Dynamic + Hardcoded Cards */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* 1. LIVE POSTS FROM DATABASE */}
            {loading ? (
              <div className="flex items-center justify-center py-10">
                <Loader2 className="animate-spin text-[#14B8A6]" size={24} />
                <span className="ml-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Loading Live Feed...</span>
              </div>
            ) : (
              dbRequests.map((req) => (
                <RequestCard 
                  key={req.id}
                  category={req.category || "Community"}
                  urgency={req.priority || "Medium"}
                  status="Live"
                  title={req.title}
                  desc={req.description}
                  tags={req.tags || []}
                  author={req.authorName || "User"}
                  meta={`${req.location || 'Remote'} • New Signal`}
                />
              ))
            )}

            {/* 2. HARDCODED POSTS (RETAINED) */}
            <RequestCard 
              category="Web Development" urgency="High" status="Open"
              title="Need help making my portfolio responsive before demo day"
              desc="My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening."
              tags={["HTML/CSS", "Responsive", "Portfolio"]}
              author="Sara Noor"
              meta="Karachi • 1 helper interested"
            />
            <RequestCard 
              category="Design" urgency="Medium" status="Open"
              title="Looking for Figma feedback on a volunteer event poster"
              desc="I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy."
              tags={["Figma", "Poster", "Design Review"]}
              author="Muhammad"
              meta="Lahore • 1 helper interested"
            />
            <RequestCard 
              category="Career" urgency="Low" status="Solved"
              title="Need mock interview support for internship applications"
              desc="Applying to frontend internships and need someone to practice behavioral and technical interview questions with me."
              tags={["Interview Prep", "Career", "Frontend"]}
              author="Sara Noor"
              meta="Remote • 2 helpers interested"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

/* --- SMALL COMPONENTS --- */

function FilterItem({ label, placeholder, isSelect }: any) {
  return (
    <div className="space-y-3">
      <label className="text-[11px] font-bold text-[#112620]/60 uppercase tracking-widest">{label}</label>
      <div className={`w-full bg-[#FBFBFB] border border-gray-100 rounded-[22px] p-5 flex justify-between items-center ${isSelect ? 'cursor-pointer' : ''}`}>
        {isSelect ? (
          <>
            <span className="text-sm text-gray-400 font-medium">{placeholder}</span>
            <ChevronDown size={20} className="text-[#112620]" />
          </>
        ) : (
          <input className="bg-transparent w-full outline-none text-sm text-gray-700 placeholder:text-gray-300" placeholder={placeholder} />
        )}
      </div>
    </div>
  );
}

function RequestCard({ category, urgency, status, title, desc, tags, author, meta }: any) {
  return (
    <div className="bg-white p-8 rounded-[40px] border border-gray-50 shadow-sm space-y-5 transition-all hover:shadow-md">
      <div className="flex gap-2">
        <span className="bg-[#E6F4F1] text-[#14B8A6] text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">{category}</span>
        <span className={`text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider ${
          urgency === 'High' ? 'bg-red-50 text-red-400' : 'bg-orange-50 text-orange-400'
        }`}>{urgency}</span>
        <span className="bg-[#F0F2F1] text-gray-500 text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">{status}</span>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold tracking-tight text-[#112620]">{title}</h3>
        <p className="text-sm text-gray-400 leading-relaxed font-medium">{desc}</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {tags.map((tag: any) => (
          <span key={tag} className="bg-[#F0F4F3] text-gray-500 text-[10px] font-bold px-4 py-1.5 rounded-full">{tag}</span>
        ))}
      </div>

      <div className="flex justify-between items-end pt-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#112620] rounded-full flex items-center justify-center text-white text-[10px] font-bold">
            {author.charAt(0)}
          </div>
          <div>
            <p className="font-bold text-[#112620] text-sm">{author}</p>
            <p className="text-[11px] text-gray-400 font-medium">{meta}</p>
          </div>
        </div>
        <button className="px-8 py-3 bg-white border border-gray-100 rounded-full text-xs font-bold text-[#112620] shadow-sm hover:bg-gray-50 transition-all active:scale-95">
          Open details
        </button>
      </div>
    </div>
  );
}