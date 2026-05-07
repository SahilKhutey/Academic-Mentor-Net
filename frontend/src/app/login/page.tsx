'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { loginUser } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Card';

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const data = await loginUser({ email, password });
      // Assuming backend returns { access_token, user_id, role, full_name, email }
      setAuth(data.access_token, { 
        id: data.user_id, 
        role: data.role,
        full_name: data.full_name,
        email: data.email
      });
      
      const dashboardPath = data.role === 'mentor' ? '/dashboard/mentor' : '/dashboard/student';
      router.push(dashboardPath);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-mesh flex items-center justify-center p-4">
      <div className="w-full max-w-md glass p-8 shadow-2xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Welcome Back</h2>
          <p className="text-zinc-400 text-sm">Sign in to your academic ecosystem</p>
        </div>

        <form className="space-y-6" onSubmit={handleLogin}>
          <Input 
            label="Email Address"
            type="email" 
            placeholder="name@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input 
            label="Password"
            type="password" 
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            error={error}
          />

          <Button 
            className="w-full mt-4" 
            size="lg"
            type="submit"
            isLoading={loading}
          >
            Sign In
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-zinc-500">
          Don't have an account? <Link href="/signup" className="text-indigo-400 font-semibold hover:underline">Create one</Link>
        </div>
      </div>
    </main>
  );
}
