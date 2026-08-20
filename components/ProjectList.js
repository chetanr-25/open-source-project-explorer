"use client";

import { useState } from 'react';
import ProjectCard from './ProjectCard';
import EmptyState from './EmptyState';

export default function ProjectList({ projects = [] }) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  if (projects.length === 0) {
    return (
      <EmptyState
        title="No Projects Found"
        message="No projects match your current filters. Try adjusting your search or clearing a filter."
        actionText="Clear Filters"
      />
    );
  }

  return (
    <div>
      {/* View toggle */}
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] text-text-muted">
          {projects.length} {projects.length === 1 ? 'result' : 'results'}
        </span>
        <div className="flex items-center gap-1 p-0.5 bg-surface-2 border border-border-app rounded-[4px]">
          <button
            onClick={() => setViewMode('grid')}
            title="Grid view"
            className={`px-2 py-1 rounded-[3px] text-[10px] font-mono transition-all ${
              viewMode === 'grid'
                ? 'bg-surface-app border border-border-app text-text-primary shadow-sm'
                : 'text-text-muted hover:text-text-secondary'
            }`}
          >
            ⊞ GRID
          </button>
          <button
            onClick={() => setViewMode('list')}
            title="List view"
            className={`px-2 py-1 rounded-[3px] text-[10px] font-mono transition-all ${
              viewMode === 'list'
                ? 'bg-surface-app border border-border-app text-text-primary shadow-sm'
                : 'text-text-muted hover:text-text-secondary'
            }`}
          >
            ☰ LIST
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <div key={project.id} style={{ animationDelay: `${i * 30}ms` }}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-surface-app border border-border-app rounded-[4px] overflow-hidden">
          {/* List header */}
          <div className="flex items-center gap-4 px-4 py-2 border-b border-border-app bg-surface-2">
            <div className="w-8 flex-shrink-0" />
            <div className="flex-1 font-mono text-[9px] font-bold text-text-muted uppercase tracking-wider">Name</div>
            <div className="hidden md:block w-48 font-mono text-[9px] font-bold text-text-muted uppercase tracking-wider">Stack</div>
            <div className="hidden sm:block w-20 text-right font-mono text-[9px] font-bold text-text-muted uppercase tracking-wider">Stars</div>
            <div className="w-8" />
          </div>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} listView />
          ))}
        </div>
      )}
    </div>
  );
}
