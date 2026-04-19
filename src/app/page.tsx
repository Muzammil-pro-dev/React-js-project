"use client";
import React from 'react';
import Link from 'next/link'; // Navigation ke liye Link add kiya
import { ArrowRight, Sparkles, Layout, Database, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F5F1E9] text-[#112620]">
      <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 space-y-16">
        
        {/* HERO SECTION - SMIT GRAND CODING NIGHT 2026 */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Headline & Stats */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase">SMIT GRAND CODING NIGHT 2026</p>
              <h1 className="text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.05]">
                Find help faster. <br /> Become help that matters.
              </h1>
              <p className="max-w-xl text-sm text-gray-400 font-medium leading-relaxed">
                HelpHub AI is a community-powered support network for students, mentors, creators, and builders. Ask for help, offer help, track impact, and let AI surface smarter matches across the platform.
              </p>
            </div>

            {/* UPDATED BUTTONS */}
            <div className="flex items-center gap-4">
              <Link 
                href="/notifications" 
                className="px-10 py-4 bg-[#14B8A6] text-white rounded-full font-bold text-sm shadow-lg shadow-[#14B8A6]/20 hover:brightness-105 hover:scale-[1.02] transition-all active:scale-95 flex items-center justify-center"
              >
                Open product demo
              </Link>
              <Link 
                href="/create" 
                className="px-10 py-4 bg-white border border-gray-100 rounded-full font-bold text-sm text-[#112620] hover:bg-gray-50 hover:scale-[1.02] transition-all active:scale-95 flex items-center justify-center"
              >
                Post a request
              </Link>
            </div>

            {/* Stats Cards Row */}
            <div className="grid grid-cols-3 gap-4">
              <StatMini title="Members" value="384+" label="Students, mentors, and helpers" />
              <StatMini title="Requests" value="54+" label="Support posts shared across learning journeys" />
              <StatMini title="Solved" value="23+" label="Problems resolved through fast community action" />
            </div>
          </div>

          {/* Right Column: Live Product Feel Card */}
          <div className="lg:col-span-5 bg-[#112620] rounded-[45px] p-10 text-white relative overflow-hidden">
            <div className="absolute top-8 right-8 w-12 h-12 bg-yellow-400 rounded-full blur-sm opacity-80"></div>
            <div className="space-y-6 relative z-10">
              <p className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">Live Product Feel</p>
              <h2 className="text-4xl font-bold tracking-tighter leading-tight">More than a form. <br /> More like an ecosystem.</h2>
              <p className="text-xs text-gray-400 font-medium">A polished multi-page experience inspired by product platforms, with AI summaries, trust scores, and contributor signals built directly in Next.js.</p>
              
              <div className="space-y-3 pt-4">
                <DarkFeature label="AI request intelligence" desc="Auto-categorization, urgency detection, and trend snapshots." />
                <DarkFeature label="Community trust graph" desc="Badges, helper rankings, and visible contribution history." />
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                   <p className="text-lg font-bold">22%</p>
                   <p className="text-[10px] text-gray-500">Top trust score currently active across the sample network.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE FLOW SECTION */}
        <section className="space-y-10">
          <div className="flex justify-between items-end">
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-widest">Core Flow</p>
              <h2 className="text-4xl font-bold tracking-tighter">From struggling alone to solving together</h2>
            </div>
            <Link href="/onboarding" className="px-6 py-2 bg-white rounded-full border border-gray-100 text-[11px] font-bold hover:bg-gray-50 transition-all">
              Try onboarding AI
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FlowCard title="Ask for help clearly" desc="Create structured requests with category, urgency, AI suggestions, and tags." />
            <FlowCard title="Discover the right people" desc="Use the request feed, helper lists, and smart notifications to move quickly." />
            <FlowCard title="Track real contribution" desc="Trust scores, badges, and rankings help the community recognize support." />
          </div>
        </section>

        {/* FEATURED REQUESTS SECTION */}
        <section className="space-y-10">
          <div className="flex justify-between items-end">
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-widest">Featured Requests</p>
              <h2 className="text-4xl font-bold tracking-tighter">Community problems currently in motion</h2>
            </div>
            <Link href="/explore" className="px-6 py-2 bg-white rounded-full border border-gray-100 text-[11px] font-bold hover:bg-gray-50 transition-all">
              View full feed
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <RequestCard 
              category="Web Development" 
              urgency="High" 
              title="Need help making my portfolio responsive before demo day" 
              author="Zara Noor" 
              tags={["HTML/CSS", "Portfolio", "Responsive"]}
            />
            <RequestCard 
              category="Design" 
              urgency="Medium" 
              title="Looking for Figma feedback on a volunteer event poster" 
              author="Muhammad" 
              tags={["Figma", "Poster", "Design Review"]}
            />
            <RequestCard 
              category="Career" 
              urgency="Low" 
              title="Need mock interview support for internship applications" 
              author="Zara Noor" 
              tags={["Interview Prep", "Career"]}
              status="Solved"
            />
          </div>
        </section>

        <footer className="text-center py-10 border-t border-gray-100 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          Helphub AI is built as a premium feel multi-page community support product.
        </footer>
      </main>
    </div>
  );
}

/* --- UI COMPONENTS (UNCHANGED STYLING) --- */
function StatMini({ title, value, label }: any) {
  return (
    <div className="bg-white p-8 rounded-[35px] shadow-sm border border-gray-50 space-y-2">
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{title}</p>
      <h3 className="text-3xl font-bold tracking-tighter">{value}</h3>
      <p className="text-[10px] text-gray-400 leading-tight">{label}</p>
    </div>
  );
}

function DarkFeature({ label, desc }: any) {
  return (
    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-1">
      <p className="text-xs font-bold">{label}</p>
      <p className="text-[10px] text-gray-500">{desc}</p>
    </div>
  );
}

function FlowCard({ title, desc }: any) {
  return (
    <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-50 space-y-4">
      <h4 className="text-lg font-bold tracking-tight">{title}</h4>
      <p className="text-xs text-gray-400 font-medium leading-relaxed">{desc}</p>
    </div>
  );
}

function RequestCard({ category, urgency, title, author, tags, status = "Open" }: any) {
  return (
    <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-50 space-y-6 flex flex-col justify-between">
      <div className="space-y-4">
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-emerald-50 text-[#14B8A6] text-[9px] font-bold rounded-full uppercase">{category}</span>
          <span className={`px-3 py-1 ${urgency === 'High' ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-500'} text-[9px] font-bold rounded-full uppercase`}>{urgency}</span>
          <span className="px-3 py-1 bg-gray-50 text-gray-400 text-[9px] font-bold rounded-full uppercase">{status}</span>
        </div>
        <h4 className="text-lg font-bold tracking-tight leading-snug">{title}</h4>
        <div className="flex flex-wrap gap-2">
          {tags.map((t: any) => (
            <span key={t} className="px-3 py-1 border border-gray-100 rounded-full text-[9px] font-bold text-gray-400">{t}</span>
          ))}
        </div>
      </div>
      <div className="flex justify-between items-center pt-4 border-t border-gray-50">
        <div>
          <p className="text-[10px] font-bold text-[#112620]">{author}</p>
          <p className="text-[9px] text-gray-400">Karachi • 1 helper interested</p>
        </div>
        <button className="px-4 py-2 border border-gray-100 rounded-lg text-[9px] font-bold uppercase hover:bg-gray-50 transition-all">Open details</button>
      </div>
    </div>
  );
}