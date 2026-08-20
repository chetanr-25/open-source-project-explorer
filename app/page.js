import Link from 'next/link';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';

export default function HomePage() {
  const totalProjects    = projects.length;
  const uniqueDomains    = Array.from(new Set(projects.map(p => p.domain)));
  const totalDomains     = uniqueDomains.length;
  const beginnerCount    = projects.filter(p => p.beginnerFriendly).length;
  const gfiCount         = projects.filter(p => p.goodFirstIssue).length;
  const totalStars       = projects.reduce((acc, p) => acc + p.stars, 0);

  const featuredProjects = [...projects].sort((a, b) => b.stars - a.stars).slice(0, 3);

  const stats = [
    { label: 'Repositories',     value: String(totalProjects).padStart(2, '0') },
    { label: 'Domains',          value: String(totalDomains).padStart(2, '0') },
    { label: 'Beginner-Friendly',value: String(beginnerCount).padStart(2, '0') },
    { label: 'Good First Issue', value: String(gfiCount).padStart(2, '0') },
    { label: 'Total Stars',      value: `${(totalStars / 1000).toFixed(0)}k` },
  ];

  return (
    <div className="space-y-12 animate-fadein">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="max-w-2xl">
        <div className="font-mono text-[10px] text-text-muted mb-3 tracking-widest uppercase">
          v1.0.0 // open-source-project-explorer
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-text-primary leading-tight mb-4">
          Find your next<br />
          <span className="text-accent-app">open-source</span> contribution.
          <span className="cursor-blink" />
        </h1>
        <p className="text-text-secondary text-sm leading-relaxed mb-6 max-w-lg">
          A curated index of open-source repositories filtered by domain, difficulty,
          and contribution readiness. Built for developers who want to contribute, not just browse.
        </p>
        <div className="flex items-center gap-3">
          <Link href="/projects">
            <span className="px-5 py-2.5 bg-text-primary text-bg-app hover:bg-text-primary/90 text-xs font-mono font-bold rounded-[4px] transition-all cursor-pointer inline-block tracking-wider">
              BROWSE PROJECTS →
            </span>
          </Link>
          <Link href="/saved">
            <span className="px-5 py-2.5 bg-transparent border border-border-app text-text-secondary hover:text-text-primary hover:border-text-muted text-xs font-mono rounded-[4px] transition-all cursor-pointer inline-block tracking-wider">
              VIEW SAVED
            </span>
          </Link>
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────────── */}
      <section className="border-y border-border-app py-5">
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-0 divide-x divide-border-app">
          {stats.map(({ label, value }) => (
            <div key={label} className="text-center px-4 first:pl-0 last:pr-0">
              <div className="font-mono text-xl font-bold text-text-primary tabular-nums leading-none">
                {value}
              </div>
              <div className="font-mono text-[9px] font-bold text-text-muted uppercase tracking-widest mt-1.5">
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Domain index ─────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-mono text-[9px] font-bold text-text-muted uppercase tracking-widest">
            /domains
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {uniqueDomains.map(domain => {
            const count = projects.filter(p => p.domain === domain).length;
            return (
              <Link key={domain} href={`/projects?domain=${encodeURIComponent(domain)}`}>
                <span className="group flex items-center gap-2 px-3 py-1.5 bg-surface-app border border-border-app hover:border-text-muted text-text-secondary hover:text-text-primary text-[10px] font-mono rounded-[4px] transition-all cursor-pointer uppercase">
                  {domain}
                  <span className="text-text-muted group-hover:text-text-secondary transition-colors tabular-nums">
                    {count}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── Featured ─────────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between border-b border-border-app pb-3 mb-5">
          <div className="flex items-center gap-3">
            <h2 className="font-mono text-[9px] font-bold text-text-muted uppercase tracking-widest">
              /featured
            </h2>
            <span className="font-mono text-[9px] text-text-muted">
              — top by stars
            </span>
          </div>
          <Link href="/projects" className="font-mono text-[10px] text-accent-app hover:text-accent-hover transition-colors">
            VIEW ALL →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredProjects.map((project, i) => (
            <div key={project.id} style={{ animationDelay: `${i * 60}ms` }} className="animate-fadein">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </section>

      {/* ── Quick guide ──────────────────────────────────────── */}
      <section className="border-t border-border-app pt-10">
        <h2 className="font-mono text-[9px] font-bold text-text-muted uppercase tracking-widest mb-5">/how-it-works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { step: '01', title: 'Search & Filter', desc: 'Use the grep bar and filters to narrow by domain, difficulty, or tech stack.' },
            { step: '02', title: 'Read the Details', desc: 'Click any project to see its metadata, tech stack, and contribution labels.' },
            { step: '03', title: 'Bookmark & Return', desc: 'Save projects you want to contribute to. They persist across sessions.' },
          ].map(({ step, title, desc }) => (
            <div key={step} className="bg-surface-app border border-border-app rounded-[4px] p-5">
              <div className="font-mono text-[9px] font-bold text-accent-app mb-2 tracking-widest">{step}</div>
              <h3 className="text-sm font-semibold text-text-primary mb-1.5">{title}</h3>
              <p className="text-text-secondary text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
