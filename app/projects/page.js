"use client";

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { projects } from '../../data/projects';
import SearchBar from '../../components/SearchBar';
import FilterBar from '../../components/FilterBar';
import ProjectList from '../../components/ProjectList';

function ProjectsContent() {
  const searchParams = useSearchParams();
  const initialDomain = searchParams.get('domain') || '';

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDomain, setActiveDomain] = useState(initialDomain);
  const [activeDifficulty, setActiveDifficulty] = useState('');
  const [beginnerFriendlyOnly, setBeginnerFriendlyOnly] = useState(false);
  const [goodFirstIssueOnly, setGoodFirstIssueOnly] = useState(false);
  const [sortBy, setSortBy] = useState('stars');

  // Compute domains from data
  const domains = useMemo(() => {
    return Array.from(new Set(projects.map(p => p.domain)));
  }, []);

  // Filter and Sort Projects
  const filteredProjects = useMemo(() => {
    let result = [...projects];

    // Filter by Domain
    if (activeDomain) {
      result = result.filter(p => p.domain === activeDomain);
    }

    // Filter by Difficulty
    if (activeDifficulty) {
      result = result.filter(p => p.difficulty === activeDifficulty);
    }

    // Filter by Beginner Friendly
    if (beginnerFriendlyOnly) {
      result = result.filter(p => p.beginnerFriendly);
    }

    // Filter by Good First Issue
    if (goodFirstIssueOnly) {
      result = result.filter(p => p.goodFirstIssue);
    }

    // Search term match (name, description, technologies)
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.technologies.some(tech => tech.toLowerCase().includes(term))
      );
    }

    // Sorting
    if (sortBy === 'stars') {
      result.sort((a, b) => b.stars - a.stars);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
    }

    return result;
  }, [searchTerm, activeDomain, activeDifficulty, beginnerFriendlyOnly, goodFirstIssueOnly, sortBy]);

  return (
    <div className="space-y-6 max-w-6xl mx-auto py-4">
      <div>
        <h1 className="text-xl font-bold text-text-primary mb-1 uppercase font-mono">/projects</h1>
        <p className="text-text-secondary text-xs">Search and filter active open-source projects.</p>
      </div>

      <div className="flex flex-col gap-4">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />

        <FilterBar
          activeDomain={activeDomain}
          setActiveDomain={setActiveDomain}
          activeDifficulty={activeDifficulty}
          setActiveDifficulty={setActiveDifficulty}
          beginnerFriendlyOnly={beginnerFriendlyOnly}
          setBeginnerFriendlyOnly={setBeginnerFriendlyOnly}
          goodFirstIssueOnly={goodFirstIssueOnly}
          setGoodFirstIssueOnly={setGoodFirstIssueOnly}
          sortBy={sortBy}
          setSortBy={setSortBy}
          domains={domains}
        />
      </div>

      <div className="flex items-center justify-between border-b border-border-app pb-2">
        <span className="text-xs font-mono font-bold text-text-secondary">
          {filteredProjects.length} {filteredProjects.length === 1 ? 'RECORD' : 'RECORDS'} MATCHED
        </span>
      </div>

      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="font-mono text-xs text-text-secondary animate-pulse">[ LOAD_DATA... ]</div>
      </div>
    }>
      <ProjectsContent />
    </Suspense>
  );
}
