"use client";
import React, { useState } from 'react';
import { auth, db } from '@/lib/firebase.config';
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Update Firebase Profile
      await updateProfile(user, { displayName: name });

      // Create Firestore User Document (Design system stats)
      await setDoc(doc(db, "users", user.uid), {
        displayName: name,
        email: email,
        trustScore: 70, // Default starting score
        contributions: 0,
        createdAt: new Date(),
      });

      router.push("/dashboard");
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F1E9] flex items-center justify-center p-6">
      <div className="max-w-[500px] w-full bg-white rounded-[45px] p-12 shadow-sm border border-gray-50 space-y-10">
        
        {/* Branding (Same as Screenshot) */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 bg-[#14B8A6] rounded-2xl flex items-center justify-center text-white font-black text-2xl mx-auto shadow-lg shadow-[#14B8A6]/20">
            H
          </div>
          <h1 className="text-4xl font-bold tracking-tighter text-[#112620]">Create Account</h1>
          <p className="text-gray-400 text-sm font-medium">Join the community of modern builders.</p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSignup} className="space-y-4">
          <div className="space-y-1">
            <input 
              type="text" 
              placeholder="Full Name" 
              required
              className="w-full bg-[#FBFBFB] border border-gray-100 rounded-full px-8 py-4 outline-none focus:ring-2 ring-[#14B8A6]/10 text-sm"
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <input 
              type="email" 
              placeholder="Email Address" 
              required
              className="w-full bg-[#FBFBFB] border border-gray-100 rounded-full px-8 py-4 outline-none focus:ring-2 ring-[#14B8A6]/10 text-sm"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <input 
              type="password" 
              placeholder="Create Password" 
              required
              className="w-full bg-[#FBFBFB] border border-gray-100 rounded-full px-8 py-4 outline-none focus:ring-2 ring-[#14B8A6]/10 text-sm"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="w-full py-5 bg-[#112620] text-white rounded-full font-bold text-sm hover:shadow-xl transition-all active:scale-95 mt-4">
            Get Started
          </button>
        </form>

        <p className="text-center text-xs font-bold text-gray-400">
          Already have an account? <Link href="/login" className="text-[#14B8A6] hover:underline">Log in</Link>
        </p>

      </div>
    </div>
  );
}