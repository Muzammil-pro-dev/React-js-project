"use client";
import React, { useState } from 'react';
import { db, auth } from '@/lib/firebase.config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

export default function CreateRequest() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: '',
    category: 'Web Development',
    urgency: 'High'
  });
const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    await addDoc(collection(db, "requests"), {
      title: formData.title,
      description: formData.description,
      category: formData.category,
      urgency: formData.urgency,
      // Yeh line sabse zaroori hai dynamic sorting ke liye
      createdAt: serverTimestamp(), 
      authorName: auth.currentUser?.displayName || "Anonymous",
    });
    
    // Success ke baad Explore page par bhej dein
    router.push('/explore'); 
  } catch (error) {
    console.error("Error saving document:", error);
  }
};

  return (
    <div className="min-h-screen bg-[#F5F1E9] p-6 lg:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* HEADER SECTION */}
        <div className="bg-[#2D3331] rounded-[2rem] p-10 text-white relative overflow-hidden">
          <span className="text-[10px] font-bold tracking-widest uppercase opacity-60">Create Request</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 max-w-2xl leading-tight">
            Turn a rough problem into a clear help request.
          </h1>
          <p className="mt-4 text-gray-400 text-sm">
            Use built-in AI suggestions for category, urgency, tags, and a stronger description rewrite.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          
          {/* LEFT: MAIN FORM */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 shadow-sm space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">Title</label>
              <input 
                type="text"
                placeholder="Need review on my JavaScript quiz app before submission"
                className="w-full bg-[#F9F7F2] border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-[#14B8A6] outline-none"
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">Description</label>
              <textarea 
                rows={5}
                placeholder="Explain the challenge, your current progress, deadline, and what kind of help would be useful."
                className="w-full bg-[#F9F7F2] border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-[#14B8A6] outline-none resize-none"
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">Tags</label>
                <input 
                  type="text"
                  placeholder="JavaScript, Debugging, Review"
                  className="w-full bg-[#F9F7F2] border-none rounded-2xl p-4 text-sm outline-none"
                  onChange={(e) => setFormData({...formData, tags: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">Category</label>
                <select 
                  className="w-full bg-[#F9F7F2] border-none rounded-2xl p-4 text-sm outline-none appearance-none"
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  <option>Web Development</option>
                  <option>UI/UX Design</option>
                  <option>Mobile App</option>
                </select>
              </div>
            </div>

            <div className="w-1/2">
              <label className="block text-xs font-bold text-gray-500 mb-2">Urgency</label>
              <select 
                className="w-full bg-[#F9F7F2] border-none rounded-2xl p-4 text-sm outline-none appearance-none"
                onChange={(e) => setFormData({...formData, urgency: e.target.value})}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>

            <div className="flex gap-4 pt-4">
              <button type="button" className="px-8 py-4 border border-gray-200 rounded-full text-xs font-bold hover:bg-gray-50 transition-all">
                Apply AI suggestions
              </button>
              <button 
                type="submit" 
                disabled={loading}
                className="px-8 py-4 bg-[#14B8A6] text-white rounded-full text-xs font-bold shadow-lg shadow-[#14B8A6]/20 hover:brightness-105 active:scale-95 transition-all disabled:opacity-50"
              >
                {loading ? "Publishing..." : "Publish request"}
              </button>
            </div>
          </form>

          {/* RIGHT: AI ASSISTANT PANEL */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm space-y-8 border border-gray-100/50">
            <div>
              <span className="text-[10px] font-bold text-[#14B8A6] uppercase tracking-widest">AI Assistant</span>
              <h3 className="text-2xl font-bold mt-2 leading-tight">Smart request guidance</h3>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center py-2 border-b border-gray-50">
                <span className="text-xs text-gray-400 font-medium">Suggested category</span>
                <span className="text-xs font-bold text-gray-800">Community</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-50">
                <span className="text-xs text-gray-400 font-medium">Detected urgency</span>
                <span className="text-xs font-bold text-gray-800">Low</span>
              </div>
              <div className="space-y-2">
                <span className="text-xs text-gray-400 font-medium">Suggested tags</span>
                <p className="text-xs font-bold text-gray-800">Add more detail for smarter tags</p>
              </div>
              <div className="space-y-2">
                <span className="text-xs text-gray-400 font-medium">Rewrite suggestion</span>
                <p className="text-xs font-bold text-gray-800 leading-relaxed">
                  Start describing the challenge to generate a stronger version.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}