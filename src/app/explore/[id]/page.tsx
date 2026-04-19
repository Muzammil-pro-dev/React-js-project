"use client";
import React from 'react';

export default function ExplorePage() {
  const requests = [
    {
      category: "Web Development",
      urgency: "High",
      status: "Open",
      title: "Need help making my portfolio responsive before demo day",
      desc: "My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.",
      tags: ["HTML/CSS", "Responsive", "Portfolio"],
      author: "Sara Noor",
      location: "Karachi",
      helpers: "1 helper interested"
    },
    {
      category: "Design",
      urgency: "Medium",
      status: "Open",
      title: "Looking for Figma feedback on a volunteer event poster",
      desc: "I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy.",
      tags: ["Figma", "Poster", "Design Review"],
      author: "Ayesha Khan",
      location: "Lahore",
      helpers: "1 helper interested"
    },
    {
      category: "Career",
      urgency: "Low",
      status: "Solved",
      title: "Need mock interview support for internship applications",
      desc: "Applying to frontend internships and need someone to practice behavioral and technical interview questions with me.",
      tags: ["Interview Prep", "Career", "Frontend"],
      author: "Sara Noor",
      location: "Remote",
      helpers: "2 helpers interested"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F1E9] text-[#112620]">
      <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 space-y-10">
        
        {/* Header Section */}
        <div className="flex justify-between items-end border-b border-gray-200 pb-8">
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-[0.3em]">Core Flow</p>
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tighter">Community Feed</h1>
            <p className="text-gray-500 font-medium text-sm">Real-time requests currently in motion across the network.</p>
          </div>
          <div className="flex gap-3">
             <button className="px-6 py-2.5 bg-white border border-gray-100 rounded-full text-[11px] font-bold shadow-sm">Filter by Category</button>
             <button className="px-6 py-2.5 bg-[#14B8A6] text-white rounded-full text-[11px] font-bold shadow-lg shadow-[#14B8A6]/20">Post a request</button>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {requests.map((req, index) => (
            <div key={index} className="bg-white rounded-[45px] p-10 border border-gray-50 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-5">
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-emerald-50 text-[#14B8A6] text-[9px] font-bold rounded-full uppercase">{req.category}</span>
                  <span className={`px-3 py-1 ${req.urgency === 'High' ? 'bg-red-50 text-red-500' : req.urgency === 'Medium' ? 'bg-orange-50 text-orange-400' : 'bg-blue-50 text-blue-400'} text-[9px] font-bold rounded-full uppercase`}>
                    {req.urgency}
                  </span>
                  <span className="px-3 py-1 bg-gray-50 text-gray-400 text-[9px] font-bold rounded-full uppercase">{req.status}</span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-bold tracking-tight leading-snug">{req.title}</h3>
                  <p className="text-[11px] text-gray-400 font-medium leading-relaxed">{req.desc}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {req.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 border border-gray-100 rounded-full text-[9px] font-bold text-gray-400">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-50 flex justify-between items-center">
                <div>
                  <p className="text-[11px] font-bold">{req.author}</p>
                  <p className="text-[9px] text-gray-400 font-medium">{req.location} • {req.helpers}</p>
                </div>
                <button className="px-5 py-2.5 bg-white border border-gray-100 rounded-2xl text-[10px] font-bold hover:bg-gray-50">Open details</button>
              </div>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}