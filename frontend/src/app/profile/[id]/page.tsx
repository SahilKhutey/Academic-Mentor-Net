'use client';
import React from 'react';
import { useParams } from 'next/navigation';

export default function PublicProfile() {
  const params = useParams();
  
  const mentor = {
    name: 'Dr. Sarah Chen',
    designation: 'Associate Professor',
    institution: 'MIT',
    department: 'Department of Electrical Engineering & Computer Science',
    field: 'Quantum Computing & Information Theory',
    bio: 'Dr. Sarah Chen is a leading researcher in quantum error correction and noisy intermediate-scale quantum (NISQ) algorithms. With over 12 years of experience in both academia and industry, she has published 40+ papers in top-tier journals including Nature and Science. Her passion lies in mentoring the next generation of quantum scientists.',
    publications: [
      'Quantum Error Correction in Superconducting Qubits (Nature, 2023)',
      'Algorithms for the NISQ Era (Science, 2021)',
      'Information Theory and Quantum State Preparation (IEEE, 2019)'
    ],
    skills: ['Quantum Mechanics', 'Python', 'Qiskit', 'Linear Algebra', 'Information Theory'],
    engagement: {
      mentees: 12,
      projects: 5,
      rating: 4.9
    }
  };

  return (
    <main className="min-h-screen bg-gradient-mesh p-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Profile Header Card */}
        <section className="glass p-10 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 flex gap-4">
            <button className="glass px-6 py-2.5 text-sm font-semibold hover:bg-white/10 transition-all">Save Profile</button>
            <button className="bg-indigo-600 px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20">Request Mentorship</button>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
            <div className="w-40 h-40 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-6xl shadow-2xl">
              {mentor.name[0]}
            </div>
            
            <div className="text-center md:text-left">
              <div className="inline-block px-3 py-1 bg-indigo-500/20 text-indigo-400 text-[10px] font-bold rounded-full uppercase tracking-widest mb-4">
                Verified Mentor
              </div>
              <h1 className="text-5xl font-bold tracking-tight mb-2">{mentor.name}</h1>
              <p className="text-lg text-indigo-400 font-semibold mb-1">{mentor.designation}</p>
              <p className="text-zinc-500 font-medium uppercase tracking-widest text-sm">{mentor.institution} • {mentor.department}</p>
              
              <div className="flex gap-10 mt-8 justify-center md:justify-start">
                {Object.entries(mentor.engagement).map(([key, val]) => (
                  <div key={key}>
                    <div className="text-2xl font-bold">{val}</div>
                    <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">{key}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: About & Skills */}
          <div className="lg:col-span-2 space-y-8">
            <section className="glass p-8">
              <h3 className="text-xl font-bold mb-6">About</h3>
              <p className="text-zinc-400 leading-relaxed">
                {mentor.bio}
              </p>
            </section>

            <section className="glass p-8">
              <h3 className="text-xl font-bold mb-6">Featured Publications</h3>
              <div className="space-y-4">
                {mentor.publications.map((pub, i) => (
                  <div key={i} className="p-4 bg-white/5 rounded-xl border border-white/5 flex items-center gap-4 group hover:border-indigo-500/30 transition-all">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center text-indigo-400 font-bold text-xs">{i+1}</div>
                    <p className="text-sm font-medium group-hover:text-white transition-colors">{pub}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Expertise & Meta */}
          <div className="space-y-8">
            <section className="glass p-8">
              <h3 className="text-xl font-bold mb-6">Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {mentor.skills.map(skill => (
                  <span key={skill} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-medium hover:bg-white/10 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section className="glass p-8 bg-indigo-600/5">
              <h3 className="text-xl font-bold mb-4">Research Field</h3>
              <p className="text-indigo-400 font-bold text-lg leading-snug">
                {mentor.field}
              </p>
            </section>
          </div>

        </div>

      </div>
    </main>
  );
}
