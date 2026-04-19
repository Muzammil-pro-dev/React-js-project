"use client";
import React from 'react';

export default function NotificationsPage() {
  const notifications = [
    {
      id: 1,
      type: "Match",
      title: "New helper matched to your responsive portfolio request",
      time: "12 min ago",
      status: "Unread"
    },
    {
      id: 2,
      type: "Reputation",
      title: "Your trust score increased after a solved request",
      time: "1 hr ago",
      status: "Unread"
    },
    {
      id: 3,
      type: "Insight",
      title: "AI Center detected rising demand for interview prep",
      time: "Today",
      status: "Read"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F1E9] text-[#112620]">
      <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 space-y-10">
        
        {/* HERO BANNER - Exact Design Match */}
        <section className="bg-[#2D3339] rounded-[45px] p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden">
          <div className="space-y-4 relative z-10">
            <p className="text-[10px] font-bold tracking-[0.4em] uppercase opacity-50">Notifications</p>
            <h1 className="text-6xl lg:text-7xl font-bold tracking-tighter leading-tight">
              Stay updated on requests, helpers, and trust signals.
            </h1>
            <p className="text-gray-400 font-medium max-w-2xl text-sm mt-4">
              Track new matches, solved items, AI insights, and reputation changes in one place.
            </p>
          </div>
        </section>

        {/* NOTIFICATION FEED */}
        <div className="bg-white rounded-[45px] p-10 lg:p-14 border border-gray-50 shadow-sm space-y-8">
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-[0.3em]">Live Updates</p>
            <h2 className="text-5xl font-bold tracking-tighter">Notification feed</h2>
          </div>

          <div className="space-y-4">
            {notifications.map((notif) => (
              <div 
                key={notif.id} 
                className="bg-white border border-gray-100 rounded-[30px] p-8 flex justify-between items-center group hover:border-[#14B8A6]/30 transition-all cursor-pointer"
              >
                <div className="space-y-2">
                  <h4 className="text-[15px] font-bold text-[#112620] tracking-tight">
                    {notif.title}
                  </h4>
                  <p className="text-[11px] text-gray-400 font-medium">
                    {notif.type} • {notif.time}
                  </p>
                </div>
                
                <div className="flex items-center">
                  <span className={`px-6 py-2 rounded-full text-[10px] font-bold border ${
                    notif.status === 'Unread' 
                    ? 'border-red-50 text-red-400 bg-red-50/10' 
                    : 'border-gray-100 text-gray-400'
                  }`}>
                    {notif.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}