'use client';
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Card';
import { searchProfiles } from '@/services/search.service';

export default function ExploreMentors() {
  const [searchQuery, setSearchQuery] = useState('');
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    institution: '',
    domain: ''
  });

  useEffect(() => {
    handleSearch();
  }, []);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const data = await searchProfiles({ 
        keyword: searchQuery,
        institution: filters.institution,
        domain: filters.domain
      });
      setMentors(data);
    } catch (err) {
      console.error("Search failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-mesh p-8">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto mb-12 flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tighter text-gradient">Explore Mentors</h1>
        <div className="flex gap-4">
          <Input 
            placeholder="Search by research field, name..." 
            className="w-80"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button onClick={handleSearch} isLoading={loading}>Search</Button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters Sidebar */}
        <aside className="space-y-6">
          <Card className="p-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-indigo-400 mb-6">Refine Search</h3>
            <div className="space-y-4">
              <Input 
                label="Institution" 
                placeholder="e.g. MIT" 
                value={filters.institution}
                onChange={(e) => setFilters({...filters, institution: e.target.value})}
              />
              <Input 
                label="Domain" 
                placeholder="e.g. AI" 
                value={filters.domain}
                onChange={(e) => setFilters({...filters, domain: e.target.value})}
              />
              <Button variant="glass" size="sm" className="w-full" onClick={handleSearch}>Apply Filters</Button>
            </div>
          </Card>
        </aside>

        {/* Mentor Grid */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {loading ? (
            <div className="col-span-2 py-20 text-center text-zinc-500 font-medium">Searching our global network...</div>
          ) : (
            <>
              {mentors.map((mentor, i) => (
                <Card key={i} hoverable className="p-8">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-3xl">
                      {mentor.full_name?.[0] || 'M'}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold">{mentor.full_name || 'Academic Mentor'}</h4>
                      <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">{mentor.institution || 'Verified University'}</p>
                    </div>
                  </div>

                  <div className="mb-6 flex gap-2">
                    <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 text-[10px] font-bold rounded-full uppercase tracking-wider">
                      {mentor.field_of_study || 'General Research'}
                    </span>
                  </div>

                  <p className="text-sm text-zinc-400 mb-8 line-clamp-2 italic">
                    "{mentor.bio || 'No biography provided.'}"
                  </p>

                  <div className="flex gap-4">
                    <Button variant="primary" className="flex-1">View Profile</Button>
                    <Button variant="glass" className="flex-1">Connect</Button>
                  </div>
                </Card>
              ))}
              {mentors.length === 0 && (
                <div className="col-span-2 py-20 text-center glass border-dashed border-white/10 rounded-3xl">
                  <p className="text-zinc-500">No mentors found matching your criteria.</p>
                </div>
              )}
            </>
          )}
        </div>

      </div>
    </main>
  );
}
