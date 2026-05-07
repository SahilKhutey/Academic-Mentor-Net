'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Card';
import { useAuthStore } from '@/store/auth.store';
import { useSocket } from '@/hooks/useSocket';
import { getConversation, sendMessage as sendMsgApi } from '@/services/message.service';

export default function MessagesPage() {
  const { user } = useAuthStore();
  const socket = useSocket(user?.id);
  
  const [activeRecipient, setActiveRecipient] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeRecipient && user?.id) {
      loadConversation();
    }
  }, [activeRecipient]);

  useEffect(() => {
    if (socket) {
      socket.on('receive_message', (msg) => {
        if (msg.sender_id === activeRecipient) {
          setMessages((prev) => [...prev, msg]);
        }
      });
    }
    return () => { socket?.off('receive_message'); };
  }, [socket, activeRecipient]);

  const loadConversation = async () => {
    try {
      const data = await getConversation(user.id, activeRecipient);
      setMessages(data);
      setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } catch (err) {
      console.error("Failed to load messages", err);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeRecipient) return;

    const msgPayload = {
      sender_id: user.id,
      receiver_id: activeRecipient,
      message: newMessage
    };

    try {
      // Send via socket for real-time
      socket?.emit('send_message', msgPayload);
      
      // Persist via API
      await sendMsgApi(msgPayload);
      
      setMessages((prev) => [...prev, { ...msgPayload, created_at: new Date() }]);
      setNewMessage('');
      setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } catch (err) {
      console.error("Failed to send message", err);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-mesh p-8 flex flex-col">
      <div className="max-w-6xl mx-auto w-full flex-1 grid grid-cols-1 lg:grid-cols-4 gap-8 h-[80vh]">
        
        {/* Sidebar: Conversation List */}
        <Card className="lg:col-span-1 p-6 overflow-y-auto">
          <h3 className="text-xl font-bold mb-6">Messages</h3>
          <div className="space-y-2">
            {[1, 2, 3].map((id) => (
              <div 
                key={id}
                onClick={() => setActiveRecipient(id)}
                className={`p-4 rounded-xl cursor-pointer transition-all ${activeRecipient === id ? 'bg-indigo-600' : 'hover:bg-white/5 border border-transparent hover:border-white/10'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold">U</div>
                  <div>
                    <h5 className="font-bold text-sm">User ID: {id}</h5>
                    <p className="text-[10px] opacity-60">Last active 2h ago</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-3 p-0 flex flex-col overflow-hidden relative">
          {!activeRecipient ? (
            <div className="flex-1 flex flex-col items-center justify-center text-zinc-500">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              </div>
              <p className="font-medium">Select a conversation to start chatting</p>
            </div>
          ) : (
            <>
              {/* Chat Header */}
              <div className="p-6 border-b border-white/10 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-indigo-600/20 flex items-center justify-center font-bold text-indigo-400">U</div>
                <h4 className="font-bold">Chat with User ID: {activeRecipient}</h4>
              </div>

              {/* Message List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.sender_id === user.id ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] p-4 rounded-2xl text-sm ${msg.sender_id === user.id ? 'bg-indigo-600 rounded-tr-none' : 'glass rounded-tl-none'}`}>
                      {msg.message}
                    </div>
                  </div>
                ))}
                <div ref={scrollRef} />
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSend} className="p-6 bg-white/[0.02] border-t border-white/10 flex gap-4">
                <Input 
                  placeholder="Type your message..." 
                  className="flex-1"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                />
                <Button type="submit">Send</Button>
              </form>
            </>
          )}
        </Card>

      </div>
    </main>
  );
}
