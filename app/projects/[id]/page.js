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
        <div className="text-5xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-slate-100 mb-2">Project Not Found</h2>
        <p className="text-slate-400 text-sm mb-6">
          The project with ID "{id}" could not be found or has been removed from our catalog.
        </p>
        <Link href="/projects">
          <span className="px-5 py-2.5 bg-slate-800 border border-slate-700 hover:border-teal-500 text-slate-300 hover:text-teal-400 font-semibold rounded-xl transition-all duration-200 cursor-pointer">
            ← Back to Projects
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="max-w-4xl mx-auto">
        <Link href="/projects" className="text-sm text-teal-400 hover:text-teal-300 font-semibold inline-flex items-center gap-1 transition-colors">
          <span>← Back to Projects</span>
        </Link>
      </div>
      <ProjectDetails project={project} />
    </div>
  );
}
