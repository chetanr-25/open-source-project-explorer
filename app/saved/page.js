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
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-100 mb-2">Bookmarked Projects</h1>
        <p className="text-slate-400 text-sm">Your personal list of open-source projects you want to contribute to.</p>
      </div>

      {savedProjects.length === 0 ? (
        <EmptyState
          icon="🔖"
          title="No Saved Projects Yet"
          message="Explore open-source repositories and bookmark the ones that interest you to keep track of them here."
          actionText="Explore Projects"
          actionLink="/projects"
        />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-sm font-semibold text-slate-400">
              {savedProjects.length} {savedProjects.length === 1 ? 'project' : 'projects'} saved
            </span>
          </div>
          <ProjectList projects={savedProjects} />
        </div>
      )}
    </div>
  );
}
