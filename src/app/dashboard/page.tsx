"use client";
import React from 'react';
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#F5F1E9] text-[#112620]">
      <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 space-y-12">
        
        {/* HERO BANNER - Exact Match */}
        <section className="bg-[#2D3339] rounded-[45px] p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden">
          <div className="space-y-4 relative z-10">
            <p className="text-[10px] font-bold tracking-[0.4em] uppercase opacity-50">Dashboard</p>
            <h1 className="text-6xl lg:text-7xl font-bold tracking-tighter leading-tight">
              Welcome back, {user?.displayName || "Muhammad"}.
            </h1>
            <p className="text-gray-400 font-medium max-w-xl text-sm">
              Your command center for requests, AI insights, helper momentum, and live community activity.
            </p>
          </div>
        </section>

        {/* TOP STATS ROW */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard title="Trust Score" value="92%" desc="Driven by solved requests and consistent support." />
          <StatCard title="Helping" value="2" desc="Requests where you are currently listed as a helper." />
          <StatCard title="Open Requests" value="2" desc="Community requests currently active across the feed." />
          <StatCard title="AI Pulse" value="1 trends" desc="Trend count detected in the latest request activity." />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: RECENT REQUESTS */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex justify-between items-end">
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-widest">Recent Requests</p>
                <h2 className="text-4xl font-bold tracking-tighter">What the community needs right now</h2>
              </div>
              <button className="px-6 py-2 bg-white rounded-full border border-gray-100 text-[11px] font-bold">Go to feed</button>
            </div>

            <div className="space-y-4">
              <RequestItem 
                category="Web Development" urgency="High" title="Need help making my portfolio responsive before demo day" 
                author="Sara Noor" tags={["HTML/CSS", "Responsive", "Portfolio"]} 
              />
              <RequestItem 
                category="Design" urgency="Medium" title="Looking for Figma feedback on a volunteer event poster" 
                author="Muhammad" tags={["Figma", "Poster", "Design Review"]} 
              />
            </div>
          </div>

          {/* RIGHT: AI INSIGHTS & NOTIFICATIONS */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm space-y-6">
              <p className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-widest">AI Insights</p>
              <h3 className="font-bold text-lg">Suggested actions for you</h3>
              <div className="space-y-4 text-[11px]">
                <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-400">Most requested category</span><span className="font-bold">Web Development</span></div>
                <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-400">Your strongest trust driver</span><span className="font-bold">Design Ally</span></div>
              </div>
            </div>

            <div className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm space-y-6">
              <p className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-widest">Notifications</p>
              <h3 className="font-bold text-lg">Latest updates</h3>
              <NotificationItem title="New helper matched to your request" time="12 min ago" type="Unread" />
              <NotificationItem title="Your trust score increased" time="1 hr ago" type="Unread" />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

/* --- COMPONENTS --- */

function StatCard({ title, value, desc }: any) {
  return (
    <div className="bg-white p-8 rounded-[35px] border border-gray-50 shadow-sm space-y-2">
      <p className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-widest">{title}</p>
      <h3 className="text-4xl font-bold tracking-tighter">{value}</h3>
      <p className="text-[10px] text-gray-400 leading-tight">{desc}</p>
    </div>
  );
}

function RequestItem({ category, urgency, title, author, tags }: any) {
  return (
    <div className="bg-white p-8 rounded-[40px] border border-gray-50 shadow-sm space-y-4">
      <div className="flex gap-2">
        <span className="px-3 py-1 bg-emerald-50 text-[#14B8A6] text-[9px] font-bold rounded-full uppercase">{category}</span>
        <span className={`px-3 py-1 ${urgency === 'High' ? 'bg-red-50 text-red-500' : 'bg-orange-50 text-orange-500'} text-[9px] font-bold rounded-full uppercase`}>{urgency}</span>
      </div>
      <h4 className="text-xl font-bold tracking-tight">{title}</h4>
      <div className="flex flex-wrap gap-2">
        {tags.map((t: any) => <span key={t} className="px-3 py-1 border border-gray-100 rounded-full text-[9px] font-bold text-gray-400">{t}</span>)}
      </div>
      <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
        <p className="text-[10px] font-bold">{author} <span className="text-gray-400 font-medium ml-2">Karachi • 1 helper interested</span></p>
        <button className="px-5 py-2 border border-gray-100 rounded-xl text-[10px] font-bold">Open details</button>
      </div>
    </div>
  );
}

function NotificationItem({ title, time, type }: any) {
  return (
    <div className="p-4 bg-[#FBFBFB] rounded-2xl border border-gray-50 flex justify-between items-center">
      <div>
        <p className="text-[11px] font-bold">{title}</p>
        <p className="text-[9px] text-gray-400">{time}</p>
      </div>
      <span className="px-2 py-1 bg-red-50 text-red-400 text-[8px] font-bold rounded-md">{type}</span>
    </div>
  );
}