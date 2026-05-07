import React from 'react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-mesh flex flex-col items-center justify-center px-4">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-black/50 backdrop-blur-md border-b border-white/10">
        <div className="text-2xl font-bold tracking-tighter">
          <span className="text-gradient">MentorNet</span>
        </div>
        <div className="flex gap-6 items-center">
          <Link href="/explore" className="text-sm font-medium hover:text-indigo-400 transition-colors">Explore</Link>
          <Link href="/login" className="text-sm font-medium hover:text-indigo-400 transition-colors">Login</Link>
          <Link href="/signup" className="px-4 py-2 bg-indigo-600 rounded-full text-sm font-semibold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-5xl text-center pt-20">
        <div className="inline-block px-4 py-1.5 mb-6 glass text-xs font-semibold tracking-wider text-indigo-400 uppercase animate-float">
          The Future of Academic Networking
        </div>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8">
          Bridge the Gap Between <br />
          <span className="text-gradient">Ambition and Expertise.</span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          MentorNet is an elite ecosystem where students discover academic giants, 
          and researchers find their next groundbreaking collaboration.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <Link href="/signup" className="w-full md:w-auto px-8 py-4 bg-indigo-600 rounded-2xl text-lg font-bold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-500/25">
            Join the Network
          </Link>
          <button className="w-full md:w-auto px-8 py-4 glass text-lg font-bold hover:bg-white/10 transition-all">
            Watch Demo
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-24 w-full max-w-5xl">
        {[
          { label: 'Verified Mentors', value: '500+' },
          { label: 'Research Projects', value: '1.2k' },
          { label: 'Success Rate', value: '94%' },
          { label: 'Active Mentees', value: '5k+' }
        ].map((stat, i) => (
          <div key={i} className="glass p-6 text-center group hover:border-indigo-500/50 transition-all">
            <div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
            <div className="text-xs text-zinc-500 font-medium uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Footer Decoration */}
      <div className="fixed bottom-0 left-0 w-full h-32 bg-gradient-to-t from-indigo-500/10 to-transparent pointer-events-none"></div>
    </main>
  );
}
