"use client";

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { projects } from '../../../data/projects';
import ProjectDetails from '../../../components/ProjectDetails';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const projectId = parseInt(id, 10);
  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center text-center min-h-[400px] max-w-md mx-auto py-12">
        <div className="font-mono text-sm text-text-secondary mb-3">[ 0x404 ]</div>
        <h2 className="text-sm font-bold text-text-primary uppercase tracking-wider mb-2">Project Not Found</h2>
        <p className="text-text-secondary text-xs mb-6">
          The requested project record could not be found.
        </p>
        <Link href="/projects">
          <span className="px-3 py-1.5 bg-surface-app border border-border-app hover:border-text-secondary text-text-secondary hover:text-text-primary font-mono text-xs rounded-[6px] transition-all duration-150 cursor-pointer">
            ← BACK_TO_PROJECTS
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-4xl mx-auto py-4">
      <div className="flex">
        <Link href="/projects" className="text-xs font-mono text-text-secondary hover:text-accent-app transition-colors">
          ← BACK_TO_PROJECTS
        </Link>
      </div>
      <ProjectDetails project={project} />
    </div>
  );
}
