'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Card';
import { createProfile } from '@/services/profile.service';
import { useAuthStore } from '@/store/auth.store';

export default function OnboardingPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    bio: '',
    occupation: user?.role === 'mentor' ? 'Academic Professor' : 'Student',
    designation: '',
    institution: '',
    department: '',
    field_of_study: '',
    research_interests: '',
    github_url: '',
    linkedin_url: ''
  });

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await createProfile({
        user_id: user.id,
        ...formData
      });
      const dashboardPath = user.role === 'mentor' ? '/dashboard/mentor' : '/dashboard/student';
      router.push(dashboardPath);
    } catch (err) {
      console.error("Onboarding failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-mesh flex items-center justify-center p-8">
      <Card className="w-full max-w-2xl p-10 shadow-2xl relative overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 h-1 bg-indigo-600 transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }}></div>

        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Setup Your Academic Profile</h2>
          <p className="text-zinc-400 text-sm">Step {step} of 3: {step === 1 ? 'Academic Identity' : step === 2 ? 'Research & Expertise' : 'Social Links'}</p>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <Input label="Current Institution" placeholder="e.g. Harvard University" value={formData.institution} onChange={(e) => setFormData({...formData, institution: e.target.value})} />
            <Input label="Department" placeholder="e.g. Computer Science" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} />
            <Input label="Designation / Year" placeholder={user?.role === 'mentor' ? 'e.g. Associate Professor' : 'e.g. Senior Year'} value={formData.designation} onChange={(e) => setFormData({...formData, designation: e.target.value})} />
            <Button className="w-full mt-6" onClick={() => setStep(2)}>Next Step</Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <Input label="Field of Study" placeholder="e.g. Artificial Intelligence" value={formData.field_of_study} onChange={(e) => setFormData({...formData, field_of_study: e.target.value})} />
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1.5 ml-1">Academic Bio</label>
              <textarea 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 outline-none focus:border-indigo-500 transition-all text-sm h-32"
                placeholder="Tell us about your academic journey..."
                value={formData.bio}
                onChange={(e) => setFormData({...formData, bio: e.target.value})}
              />
            </div>
            <Input label="Research Interests (Comma separated)" placeholder="e.g. NLP, Deep Learning, Graph Theory" value={formData.research_interests} onChange={(e) => setFormData({...formData, research_interests: e.target.value})} />
            <div className="flex gap-4 mt-6">
              <Button variant="glass" className="flex-1" onClick={() => setStep(1)}>Back</Button>
              <Button className="flex-1" onClick={() => setStep(3)}>Next Step</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <Input label="LinkedIn URL" placeholder="https://linkedin.com/in/..." value={formData.linkedin_url} onChange={(e) => setFormData({...formData, linkedin_url: e.target.value})} />
            <Input label="GitHub / Portfolio URL" placeholder="https://github.com/..." value={formData.github_url} onChange={(e) => setFormData({...formData, github_url: e.target.value})} />
            <div className="flex gap-4 mt-10">
              <Button variant="glass" className="flex-1" onClick={() => setStep(2)}>Back</Button>
              <Button className="flex-1" onClick={handleSubmit} isLoading={loading}>Complete Setup</Button>
            </div>
          </div>
        )}
      </Card>
    </main>
  );
}
