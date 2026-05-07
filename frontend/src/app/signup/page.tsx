'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { registerUser } from '@/services/auth.service';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Card';

export default function SignupPage() {
  const router = useRouter();
  const [role, setRole] = useState<'student' | 'mentor'>('student');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await registerUser({
        full_name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        password: formData.password,
        role: role
      });
      router.push('/login?registered=true');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-mesh flex items-center justify-center p-4">
      <div className="w-full max-w-md glass p-8 shadow-2xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Join MentorNet</h2>
          <p className="text-zinc-400 text-sm">Empowering the next generation of academic leaders</p>
        </div>

        <div className="flex gap-2 p-1 bg-white/5 rounded-xl mb-8">
          <button 
            onClick={() => setRole('student')}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${role === 'student' ? 'bg-indigo-600 shadow-md' : 'text-zinc-500'}`}
          >
            I am a Student
          </button>
          <button 
            onClick={() => setRole('mentor')}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${role === 'mentor' ? 'bg-indigo-600 shadow-md' : 'text-zinc-500'}`}
          >
            I am a Mentor
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSignup}>
          <div className="grid grid-cols-2 gap-4">
            <Input 
              label="First Name"
              placeholder="Alan"
              value={formData.firstName}
              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
              required
            />
            <Input 
              label="Last Name"
              placeholder="Turing"
              value={formData.lastName}
              onChange={(e) => setFormData({...formData, lastName: e.target.value})}
              required
            />
          </div>

          <Input 
            label="University Email"
            type="email"
            placeholder="alan@cambridge.edu"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />

          <Input 
            label="Password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
            error={error}
          />

          <Button 
            className="w-full mt-4" 
            size="lg"
            type="submit"
            isLoading={loading}
          >
            Create Account
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-zinc-500">
          Already a member? <Link href="/login" className="text-indigo-400 font-semibold hover:underline">Log in</Link>
        </div>
      </div>
    </main>
  );
}
