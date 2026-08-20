"use client";

import { useMemo } from 'react';
import { projects } from '../../data/projects';
import useSavedProjects from '../../hooks/useSavedProjects';
import ProjectList from '../../components/ProjectList';
import EmptyState from '../../components/EmptyState';

export default function SavedProjectsPage() {
  const { savedIds } = useSavedProjects();

  const savedProjects = useMemo(() => {
    return projects.filter(project => savedIds.includes(project.id));
  }, [savedIds]);

  return (
    <div className="space-y-6 max-w-6xl mx-auto py-4">
      <div>
        <h1 className="text-xl font-bold text-text-primary mb-1 uppercase font-mono">/saved</h1>
        <p className="text-text-secondary text-xs">Saved projects bookmarked for future contributions.</p>
      </div>

      {savedProjects.length === 0 ? (
        <EmptyState
          title="No Bookmarks Found"
          message="You have not saved any projects yet. Browse active projects and click save to list them here."
          actionText="Explore Projects"
          actionLink="/projects"
        />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-border-app pb-2">
            <span className="text-xs font-mono font-bold text-text-secondary">
              {savedProjects.length} {savedProjects.length === 1 ? 'RECORD' : 'RECORDS'} SAVED
            </span>
          </div>
          <ProjectList projects={savedProjects} />
        </div>
      )}
    </div>
  );
}
