'use client';
import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { getUserRequests } from '@/services/request.service';
import { useAuthStore } from '@/store/auth.store';

export default function StudentDashboard() {
  const { user } = useAuthStore();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    try {
      const data = await getUserRequests(user.id);
      setRequests(data);
    } catch (err) {
      console.error("Failed to load dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-mesh p-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-gradient">Student Dashboard</h1>
          <p className="text-zinc-400 mt-2">Welcome back, {user?.full_name || 'Scholar'}.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="glass">Edit Profile</Button>
          <Button>Find Mentors</Button>
        </div>
      </header>

      {/* Grid Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Active Connections */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Active Mentorships
            </h3>
            
            {loading ? (
              <div className="py-20 text-center text-zinc-500 font-medium">Loading your network...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {requests.filter(r => r.status === 'accepted').map((req, i) => (
                  <Card key={i} hoverable className="bg-white/5 border-white/5">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold">
                        M
                      </div>
                      <div>
                        <h4 className="font-bold">Mentor Account</h4>
                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Verified Institution</p>
                      </div>
                    </div>
                    <Button variant="glass" size="sm" className="w-full">Open Chat</Button>
                  </Card>
                ))}
                {requests.filter(r => r.status === 'accepted').length === 0 && (
                  <div className="col-span-2 py-10 text-center glass border-dashed border-white/10 rounded-2xl">
                    <p className="text-zinc-500 text-sm">No active mentorships found. Start by exploring mentors!</p>
                    <Button variant="primary" size="sm" className="mt-4">Explore</Button>
                  </div>
                )}
              </div>
            )}
          </Card>

          {/* Research Feed Placeholder */}
          <Card className="p-8">
            <h3 className="text-xl font-bold mb-6">Collaboration Hub</h3>
            <div className="space-y-4">
              <div className="p-6 bg-white/5 rounded-2xl border border-dashed border-white/10 text-center">
                <p className="text-zinc-500 text-sm italic">New research opportunities will appear here.</p>
              </div>
            </div>
          </Card>
          {/* Meeting Schedule */}
          <section className="glass p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              Meeting Schedule
            </h3>
            <div className="space-y-4">
              {[
                { title: 'Research Discussion', date: 'Oct 24, 2023 - 10:00 AM', status: 'Confirmed' },
                { title: 'Project Review', date: 'Oct 26, 2023 - 02:30 PM', status: 'Pending' }
              ].map((meeting, i) => (
                <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/5 group hover:border-indigo-500/30 transition-all">
                  <div>
                    <h4 className="font-bold text-sm group-hover:text-indigo-400 transition-colors">{meeting.title}</h4>
                    <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mt-1">{meeting.date}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${meeting.status === 'Confirmed' ? 'bg-green-500/20 text-green-400' : 'bg-indigo-500/20 text-indigo-400'}`}>
                    {meeting.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Activity */}
        <div className="space-y-8">
          <Card className="p-8 h-full">
            <h3 className="text-xl font-bold mb-6">Academic Feed</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-indigo-600/20 flex-shrink-0 border border-indigo-500/30"></div>
                <div>
                  <p className="text-sm">Welcome to MentorNet! Complete your profile to get started.</p>
                  <p className="text-[10px] text-zinc-500 mt-1 uppercase font-bold tracking-widest">Just Now</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

      </div>
    </main>
  );
}
