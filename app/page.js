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
    <div className="space-y-12 max-w-6xl mx-auto py-4">
      {/* Left-aligned Intro Hero */}
      <section className="space-y-4 max-w-2xl">
        <h1 className="text-2xl font-bold tracking-tight text-text-primary uppercase font-mono">
          /explorer/index
        </h1>
        <p className="text-sm text-text-secondary leading-relaxed">
          A dedicated space for developers exploring open-source repositories. Browse curated projects, filter by difficulty or stack, and bookmark repositories for future contributions.
        </p>
        <div className="pt-2">
          <Link href="/projects">
            <span className="px-4 py-2 bg-text-primary text-bg-app hover:bg-text-primary/95 text-xs font-mono font-bold rounded-[6px] transition-all duration-150 inline-block cursor-pointer">
              RUN EXPLORER →
            </span>
          </Link>
        </div>
      </section>

      {/* Stats Block (Status-bar/Table Look) */}
      <section className="border-y border-border-app py-4">
        <div className="grid grid-cols-3 gap-8 divide-x divide-border-app max-w-3xl">
          <div className="text-left pl-0">
            <div className="text-xs font-mono font-bold text-text-secondary uppercase tracking-wider">Total Repos</div>
            <div className="text-lg font-mono font-bold text-text-primary mt-1">{String(totalProjects).padStart(2, '0')}</div>
          </div>
          <div className="text-left pl-8">
            <div className="text-xs font-mono font-bold text-text-secondary uppercase tracking-wider">Domains</div>
            <div className="text-lg font-mono font-bold text-text-primary mt-1">{String(totalDomains).padStart(2, '0')}</div>
          </div>
          <div className="text-left pl-8">
            <div className="text-xs font-mono font-bold text-text-secondary uppercase tracking-wider">Beginner Friendly</div>
            <div className="text-lg font-mono font-bold text-text-primary mt-1">{String(beginnerFriendlyCount).padStart(2, '0')}</div>
          </div>
        </div>
      </section>

      {/* Browse by Domain */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xs font-bold text-text-secondary uppercase tracking-wider font-mono">/domains</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {uniqueDomains.map(domain => (
            <Link key={domain} href={`/projects?domain=${encodeURIComponent(domain)}`}>
              <span className="px-3 py-1.5 bg-surface-app border border-border-app hover:border-text-secondary text-text-secondary hover:text-text-primary text-xs font-mono rounded-[6px] transition-all duration-150 cursor-pointer block uppercase">
                {domain}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-border-app pb-2">
          <h2 className="text-xs font-bold text-text-secondary uppercase tracking-wider font-mono">/featured</h2>
          <Link href="/projects" className="text-xs font-mono text-accent-app hover:text-accent-app/80 transition-colors">
            VIEW_ALL →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
