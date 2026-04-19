"use client";
import React from 'react';

export default function LeaderboardPage() {
  const leaders = [
    { name: "Muhammad", skills: "Figma, UI/UX, HTML/CSS", score: "92%", contributions: 31, color: "bg-[#14B8A6]", initials: "AK" },
    { name: "Hassan Ali", skills: "JavaScript, React, Git/GitHub", score: "88%", contributions: 24, color: "bg-[#2D3339]", initials: "HA" },
    { name: "Sara Noor", skills: "Python, Data Analysis", score: "74%", contributions: 11, color: "bg-[#FF8A65]", initials: "SN" },
  ];

  return (
    <div className="min-h-screen bg-[#F5F1E9] p-6 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header Section */}
        <header className="bg-[#2D3339] p-12 lg:p-16 rounded-[45px] text-white space-y-4">
          <p className="text-[10px] font-bold tracking-[0.2em] opacity-50 uppercase">Leaderboard</p>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter">
            Recognize the people who keep the community moving.
          </h1>
          <p className="text-gray-400 text-sm font-medium">
            Trust score, contribution count, and badges create visible momentum for reliable helpers.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Rankings Column */}
          <section className="bg-white p-12 rounded-[45px] shadow-sm border border-gray-50 space-y-8">
            <div>
              <p className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-widest mb-2">Top Helpers</p>
              <h2 className="text-5xl font-bold tracking-tighter text-[#112620]">Rankings</h2>
            </div>
            <div className="space-y-4">
              {leaders.map((user, i) => (
                <div key={i} className="flex items-center justify-between p-6 bg-white rounded-[30px] border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 ${user.color} rounded-full flex items-center justify-center text-white font-bold text-xs`}>{user.initials}</div>
                    <div>
                      <p className="font-bold text-[#112620] text-sm">#{i+1} {user.name}</p>
                      <p className="text-[11px] text-gray-400 font-medium">{user.skills}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#112620] text-sm">{user.score}</p>
                    <p className="text-[10px] text-gray-400 font-medium">{user.contributions} contributions</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Badge System Column */}
          <section className="bg-white p-12 rounded-[45px] shadow-sm border border-gray-50 space-y-8">
            <div>
              <p className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-widest mb-2">Badge System</p>
              <h2 className="text-5xl font-bold tracking-tighter text-[#112620]">Trust and achievement</h2>
            </div>
            <div className="space-y-4">
              <BadgeCard name="Muhammad" badges="Design Ally • Fast Responder • Top Mentor" progress="w-[92%]" />
              <BadgeCard name="Hassan Ali" badges="Code Rescuer • Bug Hunter" progress="w-[88%]" />
              <BadgeCard name="Sara Noor" badges="Community Voice" progress="w-[74%]" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function BadgeCard({ name, badges, progress }: any) {
  return (
    <div className="p-8 bg-[#FBFBFB] rounded-[35px] border border-gray-50 space-y-4">
      <div>
        <p className="font-bold text-[#112620] text-sm">{name}</p>
        <p className="text-[11px] text-gray-400 font-medium">{badges}</p>
      </div>
      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full bg-gradient-to-r from-yellow-500 via-emerald-500 to-[#14B8A6] ${progress}`}></div>
      </div>
    </div>
  );
}