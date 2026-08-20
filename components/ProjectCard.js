import Link from 'next/link';
import BookmarkButton from './BookmarkButton';

const DIFFICULTY_STYLES = {
  Beginner:     'text-emerald-500 border-emerald-500/30 bg-emerald-500/[0.06]',
  Intermediate: 'text-amber-400  border-amber-400/30  bg-amber-400/[0.06]',
  Advanced:     'text-rose-500   border-rose-500/30   bg-rose-500/[0.06]',
};

const DOMAIN_INITIALS = (domain) => domain.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

export default function ProjectCard({ project, listView = false }) {
  const { id, name, description, domain, technologies, difficulty, stars, beginnerFriendly, goodFirstIssue } = project;

  if (listView) {
    return (
      <Link href={`/projects/${id}`}>
        <div className="list-row flex items-center gap-4 px-4 py-3 bg-surface-app hover:bg-surface-2 transition-colors group cursor-pointer">
          {/* Domain initial avatar */}
          <div className="w-8 h-8 rounded-[4px] bg-surface-2 border border-border-app flex items-center justify-center flex-shrink-0 group-hover:border-text-muted transition-colors">
            <span className="font-mono text-[9px] font-bold text-text-muted">{DOMAIN_INITIALS(domain)}</span>
          </div>

          {/* Name + description */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm text-text-primary group-hover:text-accent-app transition-colors truncate">{name}</span>
              <span className={`flex-shrink-0 font-mono text-[9px] px-1.5 py-px rounded-[3px] border uppercase font-bold ${DIFFICULTY_STYLES[difficulty] || 'text-text-muted border-border-app'}`}>
                {difficulty[0]}
              </span>
            </div>
            <p className="text-text-secondary text-xs truncate mt-0.5">{description}</p>
          </div>

          {/* Tech stack - first 3 */}
          <div className="hidden md:flex items-center gap-1 flex-shrink-0">
            {technologies.slice(0, 3).map(tech => (
              <span key={tech} className="font-mono text-[10px] text-text-muted px-1.5 py-0.5 bg-surface-2 rounded-[3px] border border-border-app/50">
                {tech}
              </span>
            ))}
            {technologies.length > 3 && (
              <span className="font-mono text-[10px] text-text-muted">+{technologies.length - 3}</span>
            )}
          </div>

          {/* Stars */}
          <div className="hidden sm:flex items-center gap-1 flex-shrink-0 w-20 justify-end">
            <span className="text-text-muted text-xs">★</span>
            <span className="font-mono text-xs text-text-secondary tabular-nums">{(stars / 1000).toFixed(0)}k</span>
          </div>

          {/* Bookmark */}
          <div className="flex-shrink-0">
            <BookmarkButton id={id} compact />
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/projects/${id}`}>
      <div className="card-accent-hover bg-surface-app border border-border-app rounded-[4px] p-5 hover:border-text-muted/60 transition-all duration-150 flex flex-col h-full group cursor-pointer animate-fadein">

        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-[4px] bg-surface-2 border border-border-app flex items-center justify-center flex-shrink-0">
              <span className="font-mono text-[8px] font-bold text-text-muted">{DOMAIN_INITIALS(domain)}</span>
            </div>
            <h3 className="text-sm font-semibold text-text-primary group-hover:text-accent-app transition-colors leading-tight truncate">
              {name}
            </h3>
          </div>
          <BookmarkButton id={id} />
        </div>

        {/* Description */}
        <p className="text-text-secondary text-xs mb-4 flex-grow line-clamp-2 leading-relaxed">
          {description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1 mb-4">
          <span className="bg-accent-bg text-accent-app/80 font-mono text-[10px] px-2 py-0.5 rounded-[3px] border border-accent-app/15">
            {domain}
          </span>
          {technologies.slice(0, 3).map(tech => (
            <span key={tech} className="bg-surface-2 text-text-muted font-mono text-[10px] px-2 py-0.5 rounded-[3px] border border-border-app">
              {tech}
            </span>
          ))}
          {technologies.length > 3 && (
            <span className="text-text-muted font-mono text-[10px] px-1">+{technologies.length - 3}</span>
          )}
        </div>

        {/* Footer metadata */}
        <div className="flex items-center justify-between pt-3 border-t border-border-app text-[10px] font-mono">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`px-2 py-px rounded-[3px] border font-bold uppercase ${DIFFICULTY_STYLES[difficulty] || 'text-text-muted border-border-app'}`}>
              {difficulty}
            </span>
            {beginnerFriendly && (
              <span className="bg-emerald-500/[0.06] text-emerald-500 border border-emerald-500/20 px-2 py-px rounded-[3px] font-bold uppercase">
                ▸ Friendly
              </span>
            )}
            {goodFirstIssue && (
              <span className="bg-purple-500/[0.06] text-purple-400 border border-purple-500/20 px-2 py-px rounded-[3px] font-bold uppercase">
                # GFI
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 text-text-muted">
            <span>★</span>
            <span className="tabular-nums">{stars >= 1000 ? `${(stars / 1000).toFixed(0)}k` : stars}</span>
          </div>
        </div>

      </div>
    </Link>
  );
}
