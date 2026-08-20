import BookmarkButton from './BookmarkButton';
import Link from 'next/link';

const DIFFICULTY_STYLES = {
  Beginner:     'text-emerald-500 border-emerald-500/30 bg-emerald-500/[0.06]',
  Intermediate: 'text-amber-400  border-amber-400/30  bg-amber-400/[0.06]',
  Advanced:     'text-rose-500   border-rose-500/30   bg-rose-500/[0.06]',
};

export default function ProjectDetails({ project }) {
  const {
    id, name, description, domain, technologies, difficulty,
    stars, beginnerFriendly, goodFirstIssue, githubUrl, addedAt,
  } = project;

  const formattedDate = new Date(addedAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

  return (
    <div className="animate-fadein">
      {/* Header card */}
      <div className="bg-surface-app border border-border-app rounded-[4px] p-6 md:p-8 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="flex-1 min-w-0">
            {/* Breadcrumb path */}
            <div className="font-mono text-[10px] text-text-muted mb-3 flex items-center gap-1">
              <Link href="/projects" className="hover:text-accent-app transition-colors">projects</Link>
              <span>/</span>
              <span className="text-text-secondary">{domain.toLowerCase().replace(/ /g, '-')}</span>
              <span>/</span>
              <span className="text-accent-app">{name.toLowerCase().replace(/ /g, '-')}</span>
            </div>

            {/* Domain badge */}
            <div className="mb-3">
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-accent-app bg-accent-bg border border-accent-app/20 px-2 py-1 rounded-[3px]">
                {domain}
              </span>
            </div>

            <h1 className="text-2xl font-bold text-text-primary tracking-tight mb-3">{name}</h1>
            <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 flex-shrink-0">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-text-primary text-bg-app hover:bg-text-primary/90 text-[10px] font-mono font-bold rounded-[4px] transition-all inline-flex items-center gap-1.5 tracking-wider"
            >
              VIEW ON GITHUB
              <span>↗</span>
            </a>
            <BookmarkButton id={id} />
          </div>
        </div>
      </div>

      {/* Two-column detail grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Tech stack — 2 cols */}
        <div className="md:col-span-2 bg-surface-app border border-border-app rounded-[4px] p-5">
          <h3 className="font-mono text-[9px] font-bold text-text-muted uppercase tracking-widest mb-4">
            Tech Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {technologies.map(tech => (
              <span
                key={tech}
                className="bg-surface-2 text-text-secondary font-mono text-xs px-3 py-1.5 rounded-[4px] border border-border-app hover:border-text-muted hover:text-text-primary transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Labels */}
          {(beginnerFriendly || goodFirstIssue) && (
            <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-border-app">
              {beginnerFriendly && (
                <div className="flex items-center gap-2 bg-emerald-500/[0.06] border border-emerald-500/20 text-emerald-500 px-3 py-1.5 rounded-[4px] text-[10px] font-mono font-bold uppercase">
                  <span>▸</span>
                  <span>Beginner Friendly</span>
                </div>
              )}
              {goodFirstIssue && (
                <div className="flex items-center gap-2 bg-purple-500/[0.06] border border-purple-500/20 text-purple-400 px-3 py-1.5 rounded-[4px] text-[10px] font-mono font-bold uppercase">
                  <span>#</span>
                  <span>Good First Issue</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Metadata sidebar — 1 col */}
        <div className="bg-surface-app border border-border-app rounded-[4px] p-5 flex flex-col gap-0">
          <h3 className="font-mono text-[9px] font-bold text-text-muted uppercase tracking-widest mb-4">
            Repository Info
          </h3>

          {[
            { label: 'DIFFICULTY', value: (
              <span className={`font-mono text-[10px] px-2 py-px rounded-[3px] border font-bold uppercase ${DIFFICULTY_STYLES[difficulty]}`}>
                {difficulty}
              </span>
            )},
            { label: 'STARS', value: (
              <span className="font-mono text-xs text-text-primary font-bold tabular-nums">
                ★ {stars.toLocaleString()}
              </span>
            )},
            { label: 'DOMAIN', value: (
              <span className="font-mono text-[10px] text-text-secondary">{domain}</span>
            )},
            { label: 'ADDED', value: (
              <span className="font-mono text-[10px] text-text-secondary">{formattedDate}</span>
            )},
            { label: 'REPO_ID', value: (
              <span className="font-mono text-[10px] text-text-muted">#{String(id).padStart(4, '0')}</span>
            )},
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between py-2.5 border-b border-border-app last:border-0">
              <span className="font-mono text-[9px] font-bold text-text-muted uppercase tracking-wider">{label}</span>
              {value}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
