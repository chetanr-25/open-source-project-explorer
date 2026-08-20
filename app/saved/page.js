"use client";

import { useMemo } from 'react';
import { projects } from '../../data/projects';
import useSavedProjects from '../../hooks/useSavedProjects';
import ProjectList from '../../components/ProjectList';
import EmptyState from '../../components/EmptyState';

export default function SavedProjectsPage() {
  const { savedIds } = useSavedProjects();

  const savedProjects = useMemo(
    () => projects.filter(p => savedIds.includes(p.id)),
    [savedIds]
  );

  return (
    <div className="space-y-6 animate-fadein">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-primary mb-1 font-mono tracking-tight">/saved</h1>
          <p className="text-text-muted text-xs font-mono">
            Projects bookmarked for future contributions · persisted locally
          </p>
        </div>
        {savedProjects.length > 0 && (
          <span className="font-mono text-[10px] bg-accent-bg text-accent-app border border-accent-app/20 px-2.5 py-1 rounded-[4px] flex-shrink-0">
            {savedProjects.length} saved
          </span>
        )}
      </div>

      {savedProjects.length === 0 ? (
        <EmptyState
          title="No Bookmarks Yet"
          message="You haven't saved any projects. Browse the index and click ★ SAVE on any project to bookmark it here."
          actionText="Browse Projects"
          actionLink="/projects"
        />
      ) : (
        <ProjectList projects={savedProjects} />
      )}
    </div>
  );
}
