"use client";
import React, { useEffect, useState } from 'react';
import { db } from '@/lib/firebase.config';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';

export default function AICenter() {
  const [realRequests, setRealRequests] = useState([]);

  // DUMMY DATA (Jo hamesha show hoga)
  const dummyData = [
    {
      id: 'dummy-1',
      title: "Need help making my portfolio responsive before demo day",
      description: "Responsive layout issue with a short deadline. Best helpers are frontend mentors comfortable with CSS grids and media queries.",
      category: "Web Development",
      urgency: "High"
    },
    {
      id: 'dummy-2',
      title: "Looking for Figma feedback on a volunteer event poster",
      description: "A visual design critique request where feedback on hierarchy, spacing, and messaging would create the most value.",
      category: "Design",
      urgency: "Medium"
    }
  ];

  useEffect(() => {
    // ACTIVE DATA fetching from Firestore
    const q = query(
      collection(db, "requests"), 
      orderBy("createdAt", "desc"), 
      limit(5)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setRealRequests(data);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F1E9] p-6 lg:p-12">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* HERO SECTION */}
        <div className="bg-[#2D3331] rounded-[2rem] p-10 text-white shadow-xl">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-60">AI Centre</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
            See what the platform intelligence is noticing.
          </h1>
          <p className="mt-4 text-gray-400 text-sm max-w-xl">
            AI-like insights summarize demand trends, helper readiness, urgency signals, and request recommendations.
          </p>
        </div>

        {/* TOP STATS CARDS */}
        <div className="grid md:grid-cols-3 gap-6">
          <StatCard label="TREND PULSE" title="Web Development" desc="Most common support area based on active community requests." />
          <StatCard label="URGENCY WATCH" title={realRequests.length + 1} desc="Requests currently flagged high priority by the urgency detector." />
          <StatCard label="MENTOR POOL" title="2" desc="Trusted helpers with strong response history and contribution signals." />
        </div>

        {/* AI RECOMMENDATIONS SECTION */}
        <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100/50">
          <div className="mb-8">
            <span className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-[0.2em]">AI Recommendations</span>
            <h2 className="text-3xl font-bold mt-2 text-[#112620]">Requests needing attention</h2>
          </div>

          <div className="space-y-4">
            {/* 1. PEHLE ACTIVE DATA (JO SUBMIT HUA) */}
            {realRequests.map((req) => (
              <RecommendationCard 
                key={req.id}
                title={req.title}
                desc={req.description}
                tag1={req.category}
                tag2={req.urgency}
                isActive={true} 
              />
            ))}

            {/* 2. PHIR DUMMY DATA (JO HAMESHA RAHEGA) */}
            {dummyData.map((dummy) => (
              <RecommendationCard 
                key={dummy.id}
                title={dummy.title}
                desc={dummy.description}
                tag1={dummy.category}
                tag2={dummy.urgency}
                isActive={false}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Stats Card Component
function StatCard({ label, title, desc }) {
  return (
    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
      <span className="text-[9px] font-bold text-[#14B8A6] tracking-[0.1em]">{label}</span>
      <h3 className="text-2xl font-bold mt-3 text-[#112620]">{title}</h3>
      <p className="text-gray-400 text-[11px] mt-4 leading-relaxed">{desc}</p>
    </div>
  );
}

// Recommendation Card Component
function RecommendationCard({ title, desc, tag1, tag2, isActive }) {
  return (
    <div className={`rounded-3xl p-6 border transition-all cursor-pointer ${
      isActive 
      ? 'bg-white border-[#14B8A6]/20 shadow-sm mb-2' // Active data thoda highlight hoga
      : 'bg-[#F9F7F2] border-transparent hover:bg-white hover:border-gray-100' // Dummy data waisa hi rahega
    }`}>
      <div className="flex justify-between items-start">
        <h4 className="font-bold text-[#112620] text-sm mb-2">{title}</h4>
        {isActive && <span className="text-[8px] bg-[#14B8A6] text-white px-2 py-0.5 rounded-full font-bold uppercase">New</span>}
      </div>
      <p className="text-gray-500 text-xs mb-4 leading-relaxed line-clamp-2">{desc}</p>
      <div className="flex gap-2">
        <span className="px-4 py-1.5 bg-[#E7F2F0] text-[#14B8A6] rounded-full text-[10px] font-bold uppercase">{tag1}</span>
        <span className="px-4 py-1.5 bg-white text-gray-400 border border-gray-100 rounded-full text-[10px] font-bold uppercase">{tag2}</span>
      </div>
    </div>
  );
}