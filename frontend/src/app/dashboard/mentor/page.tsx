'use client';
import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { getUserRequests, acceptRequest } from '@/services/request.service';
import { useAuthStore } from '@/store/auth.store';

export default function MentorDashboard() {
  const { user } = useAuthStore();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      loadMentorData();
    }
  }, [user]);

  const loadMentorData = async () => {
    try {
      const data = await getUserRequests(user.id);
      setRequests(data);
    } catch (err) {
      console.error("Failed to load mentor data", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (requestId: number) => {
    try {
      await acceptRequest(requestId);
      loadMentorData(); // Refresh list
    } catch (err) {
      console.error("Failed to accept request", err);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-mesh p-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-gradient">Mentor Studio</h1>
          <p className="text-zinc-400 mt-2">Guiding {requests.filter(r => r.status === 'accepted').length} active mentees.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="glass">Manage Availability</Button>
          <Button>Publish Opportunity</Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Stats Bar */}
        <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Requests', value: requests.length },
            { label: 'Pending', value: requests.filter(r => r.status === 'pending').length },
            { label: 'Active Mentees', value: requests.filter(r => r.status === 'accepted').length },
            { label: 'Network Score', value: '98' }
          ].map((stat, i) => (
            <Card key={i} className="flex flex-col justify-center">
              <div className="text-2xl font-bold text-indigo-400">{stat.value}</div>
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-1">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Pending Requests */}
        <div className="lg:col-span-3 space-y-8">
          <Card className="p-8">
            <h3 className="text-xl font-bold mb-6 flex justify-between items-center">
              Incoming Mentorship Requests
              <span className="px-2 py-1 bg-indigo-500/20 text-indigo-400 text-[10px] rounded font-bold uppercase">
                {requests.filter(r => r.status === 'pending').length} New
              </span>
            </h3>
            
            {loading ? (
              <div className="py-20 text-center text-zinc-500">Loading requests...</div>
            ) : (
              <div className="space-y-4">
                {requests.filter(r => r.status === 'pending').map((req, i) => (
                  <Card key={i} className="bg-white/5 border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="flex gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-indigo-600/10 flex items-center justify-center font-bold text-2xl text-indigo-400">
                        {req.sender_id}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Student ID: {req.sender_id}</h4>
                        <p className="text-xs text-zinc-500 font-medium">Request Type: {req.request_type}</p>
                        <p className="text-sm text-zinc-400 mt-1 italic">"{req.message}"</p>
                      </div>
                    </div>
                    <div className="flex gap-3 w-full md:w-auto">
                      <Button onClick={() => handleAccept(req.id)} size="sm">Accept</Button>
                      <Button variant="glass" size="sm">Decline</Button>
                    </div>
                  </Card>
                ))}
                {requests.filter(r => r.status === 'pending').length === 0 && (
                  <div className="py-10 text-center border border-dashed border-white/10 rounded-2xl">
                    <p className="text-zinc-500 text-sm">No pending requests at the moment.</p>
                  </div>
                )}
              </div>
            )}
          </Card>
        </div>

        {/* Right Column: Expert Insights */}
        <div className="space-y-8">
          <Card className="p-8 h-full bg-indigo-600/5">
            <h3 className="text-xl font-bold mb-6">Network Insights</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="text-xs font-medium text-zinc-400 leading-relaxed">
                  "Your expertise in your field has led to a 20% increase in profile visibility this week."
                </p>
              </div>
            </div>
          </Card>
        </div>

      </div>
    </main>
  );
}
