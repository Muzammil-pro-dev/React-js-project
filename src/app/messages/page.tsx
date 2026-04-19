"use client";
import React, { useState } from 'react';

export default function MessagesPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      participants: "Muhammad — Sara Noor",
      content: "I checked your portfolio request. Share the breakpoint screenshots and I can suggest fixes.",
      time: "09:45 AM"
    },
    {
      id: 2,
      participants: "Hassan Ali — Muhammad",
      content: "Your event poster concept is solid. I would tighten the CTA and reduce the background texture.",
      time: "11:10 AM"
    }
  ]);

  const [newMessage, setNewMessage] = useState("");
  const [recipient, setRecipient] = useState("Muhammad");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg = {
      id: Date.now(),
      participants: `You — ${recipient}`,
      content: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([msg, ...messages]);
    setNewMessage("");
  };

  return (
    <div className="min-h-screen bg-[#F5F1E9] text-[#112620]">
      <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 space-y-10">
        
        {/* HERO BANNER - Exact Design Match */}
        <section className="bg-[#2D3339] rounded-[45px] p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden">
          <div className="space-y-4 relative z-10">
            <p className="text-[10px] font-bold tracking-[0.4em] uppercase opacity-50">Interaction / Messaging</p>
            <h1 className="text-6xl lg:text-7xl font-bold tracking-tighter leading-tight">
              Keep support moving through direct communication.
            </h1>
            <p className="text-gray-400 font-medium max-w-2xl text-sm mt-4">
              Basic messaging gives helpers and requesters a clear follow-up path once a match happens.
            </p>
          </div>
        </section>

        {/* MESSAGING GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: RECENT MESSAGES */}
          <div className="lg:col-span-7 bg-white rounded-[45px] p-10 lg:p-14 border border-gray-50 shadow-sm space-y-8">
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-[0.3em]">Conversation Stream</p>
              <h2 className="text-5xl font-bold tracking-tighter">Recent messages</h2>
            </div>

            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className="bg-white border border-gray-100 rounded-[30px] p-8 flex justify-between items-start group hover:border-[#14B8A6]/30 transition-all">
                  <div className="space-y-2 max-w-[80%]">
                    <p className="text-[13px] font-bold text-[#112620]">{msg.participants}</p>
                    <p className="text-[13px] text-gray-400 font-medium leading-relaxed">
                      {msg.content}
                    </p>
                  </div>
                  <div className="bg-[#F5F1E9] px-4 py-3 rounded-2xl flex items-center justify-center">
                    <span className="text-[10px] font-bold text-[#14B8A6] leading-none whitespace-nowrap uppercase">
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: SEND MESSAGE FORM */}
          <div className="lg:col-span-5 bg-white rounded-[45px] p-10 lg:p-14 border border-gray-50 shadow-sm space-y-8">
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-[0.3em]">Send Message</p>
              <h2 className="text-5xl font-bold tracking-tighter">Start a conversation</h2>
            </div>

            <form onSubmit={handleSendMessage} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 ml-2 uppercase">To</label>
                <select 
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full bg-[#FBFBFB] border border-gray-100 rounded-2xl px-6 py-4 outline-none text-[13px] font-medium appearance-none cursor-pointer"
                >
                  <option>Muhammad</option>
                  <option>Hassan Ali</option>
                  <option>Sara Noor</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 ml-2 uppercase">Message</label>
                <textarea 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Share support details, ask for files, or suggest next steps."
                  className="w-full bg-[#FBFBFB] border border-gray-100 rounded-3xl px-6 py-5 outline-none text-[13px] font-medium min-h-[180px] resize-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-[#14B8A6] text-white rounded-full font-bold text-[13px] shadow-lg shadow-[#14B8A6]/20 transition-all hover:scale-[1.02] active:scale-95"
              >
                Send
              </button>
            </form>
          </div>

        </div>
      </main>
    </div>
  );
}