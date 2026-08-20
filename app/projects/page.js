"use client";

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { projects } from '../../data/projects';
import SearchBar from '../../components/SearchBar';
import FilterBar from '../../components/FilterBar';
import ProjectList from '../../components/ProjectList';

function ProjectsContent() {
  const searchParams   = useSearchParams();
  const initialDomain  = searchParams.get('domain') || '';

  const [searchTerm,          setSearchTerm]          = useState('');
  const [activeDomain,        setActiveDomain]        = useState(initialDomain);
  const [activeDifficulty,    setActiveDifficulty]    = useState('');
  const [beginnerFriendlyOnly,setBeginnerFriendlyOnly]= useState(false);
  const [goodFirstIssueOnly,  setGoodFirstIssueOnly]  = useState(false);
  const [sortBy,              setSortBy]              = useState('stars');

  const domains = useMemo(() => Array.from(new Set(projects.map(p => p.domain))), []);

  const filteredProjects = useMemo(() => {
    let result = [...projects];
    if (activeDomain)        result = result.filter(p => p.domain === activeDomain);
    if (activeDifficulty)    result = result.filter(p => p.difficulty === activeDifficulty);
    if (beginnerFriendlyOnly)result = result.filter(p => p.beginnerFriendly);
    if (goodFirstIssueOnly)  result = result.filter(p => p.goodFirstIssue);
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.technologies.some(t => t.toLowerCase().includes(term))
      );
    }
    if (sortBy === 'stars')  result.sort((a, b) => b.stars - a.stars);
    if (sortBy === 'name')   result.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'newest') result.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
    return result;
  }, [searchTerm, activeDomain, activeDifficulty, beginnerFriendlyOnly, goodFirstIssueOnly, sortBy]);

  return (
    <div className="space-y-5 animate-fadein">
      <div>
        <h1 className="text-xl font-bold text-text-primary mb-1 font-mono tracking-tight">/projects</h1>
        <p className="text-text-muted text-xs font-mono">
          {projects.length} repos indexed · search, filter, and explore
        </p>
      </div>

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      <FilterBar
        activeDomain={activeDomain}        setActiveDomain={setActiveDomain}
        activeDifficulty={activeDifficulty} setActiveDifficulty={setActiveDifficulty}
        beginnerFriendlyOnly={beginnerFriendlyOnly} setBeginnerFriendlyOnly={setBeginnerFriendlyOnly}
        goodFirstIssueOnly={goodFirstIssueOnly}     setGoodFirstIssueOnly={setGoodFirstIssueOnly}
        sortBy={sortBy}                    setSortBy={setSortBy}
        domains={domains}
      />

      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="font-mono text-xs text-text-muted flex items-center gap-2">
          <span className="animate-pulse">●</span>
          <span>Loading projects...</span>
        </div>
      </div>
    }>
      <ProjectsContent />
    </Suspense>
  );
}
