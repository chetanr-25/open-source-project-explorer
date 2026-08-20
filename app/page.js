import Link from 'next/link';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';

export default function HomePage() {
  // Compute Quick Stats
  const totalProjects = projects.length;
  const uniqueDomains = Array.from(new Set(projects.map(p => p.domain)));
  const totalDomains = uniqueDomains.length;
  const beginnerFriendlyCount = projects.filter(p => p.beginnerFriendly).length;

  // Featured Projects (top 3 by star count)
  const featuredProjects = [...projects]
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 3);

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="text-center space-y-6 max-w-3xl mx-auto py-12">
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent pb-2">
          Open Source Project Explorer
        </h1>
        <p className="text-lg sm:text-xl text-slate-300 max-w-xl mx-auto leading-relaxed">
          Find your next open-source contribution. Search, filter, and bookmark developer-friendly repositories.
        </p>
        <div className="pt-4">
          <Link href="/projects">
            <span className="px-8 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all duration-200 inline-block hover:scale-[1.03] text-base cursor-pointer">
              Explore Projects
            </span>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6 text-center">
          <div className="text-3xl font-extrabold text-teal-400">{totalProjects}</div>
          <div className="text-sm text-slate-400 font-medium mt-1">Total Projects</div>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6 text-center">
          <div className="text-3xl font-extrabold text-emerald-400">{totalDomains}</div>
          <div className="text-sm text-slate-400 font-medium mt-1">Domains Covered</div>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6 text-center">
          <div className="text-3xl font-extrabold text-cyan-400">{beginnerFriendlyCount}</div>
          <div className="text-sm text-slate-400 font-medium mt-1">Beginner Friendly</div>
        </div>
      </section>

      {/* Browse by Domain */}
      <section className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-100">Browse by Category</h2>
          <p className="text-slate-400 text-sm mt-1">Select a domain to filter open-source projects</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {uniqueDomains.map(domain => (
            <Link key={domain} href={`/projects?domain=${encodeURIComponent(domain)}`}>
              <span className="px-4 py-2 bg-slate-800 border border-slate-700 hover:border-teal-500 hover:bg-slate-800/80 text-slate-300 hover:text-teal-400 text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer block">
                {domain}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="text-2xl font-bold text-slate-100">Featured Repositories</h2>
          <Link href="/projects" className="text-sm text-teal-400 hover:text-teal-300 font-semibold flex items-center gap-1 transition-colors">
            <span>View all</span>
            <span>→</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
