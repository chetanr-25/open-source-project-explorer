"use client";

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { projects } from '../../../data/projects';
import ProjectDetails from '../../../components/ProjectDetails';

export default function ProjectDetailsPage() {
  const { id }      = useParams();
  const projectId   = parseInt(id, 10);
  const project     = projects.find(p => p.id === projectId);
  const currentIdx  = projects.findIndex(p => p.id === projectId);
  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null;
  const nextProject = currentIdx < projects.length - 1 ? projects[currentIdx + 1] : null;

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center text-center min-h-[400px] max-w-sm mx-auto animate-fadein">
        <div className="font-mono text-sm text-text-muted mb-4 leading-tight select-none">
          <div>┌──────────────┐</div>
          <div>│   0x404 ERR  │</div>
          <div>└──────────────┘</div>
        </div>
        <h2 className="text-xs font-bold text-text-primary uppercase tracking-widest mb-2">
          Project Not Found
        </h2>
        <p className="text-text-secondary text-xs mb-6 leading-relaxed">
          The requested project record does not exist in the index.
        </p>
        <Link href="/projects">
          <span className="px-4 py-2 bg-surface-app border border-border-app hover:border-text-muted text-text-secondary hover:text-text-primary font-mono text-[10px] rounded-[4px] transition-all cursor-pointer inline-block tracking-wider">
            ← BACK TO PROJECTS
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-5xl mx-auto animate-fadein">
      {/* Top nav bar */}
      <div className="flex items-center justify-between">
        <Link href="/projects" className="font-mono text-[10px] text-text-muted hover:text-accent-app transition-colors flex items-center gap-1.5">
          <span>←</span> PROJECTS
        </Link>
        {/* Prev / Next navigation */}
        <div className="flex items-center gap-2">
          {prevProject && (
            <Link href={`/projects/${prevProject.id}`}>
              <span className="font-mono text-[10px] text-text-muted hover:text-text-primary transition-colors px-2 py-1 border border-border-app hover:border-text-muted rounded-[3px] flex items-center gap-1">
                ← <span className="hidden sm:inline truncate max-w-[100px]">{prevProject.name}</span>
              </span>
            </Link>
          )}
          <span className="font-mono text-[9px] text-text-muted tabular-nums">
            {currentIdx + 1} / {projects.length}
          </span>
          {nextProject && (
            <Link href={`/projects/${nextProject.id}`}>
              <span className="font-mono text-[10px] text-text-muted hover:text-text-primary transition-colors px-2 py-1 border border-border-app hover:border-text-muted rounded-[3px] flex items-center gap-1">
                <span className="hidden sm:inline truncate max-w-[100px]">{nextProject.name}</span> →
              </span>
            </Link>
          )}
        </div>
      </div>

      <ProjectDetails project={project} />
    </div>
  );
}
