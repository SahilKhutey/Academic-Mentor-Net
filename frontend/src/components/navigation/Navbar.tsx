'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth.store';
import { getNotifications, markAsRead } from '@/services/notification.service';

export const Navbar = () => {
  const { user, logout } = useAuthStore();
  const [notifications, setNotifications] = useState([]);
  const [showNotifs, setShowNotifs] = useState(false);

  useEffect(() => {
    if (user?.id) {
      loadNotifications();
    }
  }, [user]);

  const loadNotifications = async () => {
    try {
      const data = await getNotifications(user.id);
      setNotifications(data);
    } catch (err) {
      console.error("Failed to load notifications", err);
    }
  };

  const handleRead = async (id: number) => {
    await markAsRead(id);
    loadNotifications();
  };

  return (
    <nav className="fixed top-0 w-full z-[100] px-6 py-4 flex justify-between items-center bg-black/50 backdrop-blur-md border-b border-white/10">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-2xl font-bold tracking-tighter text-gradient">MentorNet</Link>
        {user && (
          <div className="hidden md:flex gap-6 items-center">
            <Link href="/explore" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors">Explore</Link>
            <Link href={user.role === 'mentor' ? '/dashboard/mentor' : '/dashboard/student'} className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors">Dashboard</Link>
            <Link href="/messages" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors">Messages</Link>
          </div>
        )}
      </div>

      <div className="flex items-center gap-6">
        {user ? (
          <>
            {/* Notification Bell */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifs(!showNotifs)}
                className="text-zinc-400 hover:text-white transition-colors relative p-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                {notifications.filter(n => !n.is_read).length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full"></span>
                )}
              </button>

              {showNotifs && (
                <div className="absolute top-12 right-0 w-80 glass p-4 shadow-2xl border border-white/10 z-[200]">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4 px-2">Notifications</h4>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {notifications.map((n) => (
                      <div 
                        key={n.id} 
                        className={`p-3 rounded-lg text-[11px] cursor-pointer transition-all ${n.is_read ? 'opacity-50' : 'bg-white/5 hover:bg-white/10'}`}
                        onClick={() => handleRead(n.id)}
                      >
                        <p className="font-bold text-white mb-1">{n.title}</p>
                        <p className="text-zinc-400">{n.message}</p>
                      </div>
                    ))}
                    {notifications.length === 0 && (
                      <p className="text-center py-4 text-zinc-500 text-xs">No notifications yet.</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown / Logout */}
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-xs">
                {user.full_name?.[0]}
              </div>
              <button onClick={logout} className="text-xs font-bold uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors">Logout</button>
            </div>
          </>
        ) : (
          <Link href="/login" className="px-6 py-2 bg-indigo-600 rounded-full text-xs font-bold hover:bg-indigo-500 transition-all">Login</Link>
        )}
      </div>
    </nav>
  );
};
