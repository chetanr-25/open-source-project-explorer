import Link from 'next/link';
import BookmarkButton from './BookmarkButton';

export default function ProjectCard({ project }) {
  const { id, name, description, domain, technologies, difficulty, stars, beginnerFriendly, goodFirstIssue } = project;

  const difficultyColors = {
    Beginner: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    Intermediate: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    Advanced: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
  };

  return (
    <Link href={`/projects/${id}`}>
      <div className="bg-surface-app border border-border-app rounded-[6px] p-5 hover:border-text-secondary transition-all duration-150 flex flex-col h-full group hover:shadow-sm">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-base font-semibold text-text-primary group-hover:text-accent-app transition-colors tracking-tight">
            {name}
          </h3>
          <BookmarkButton id={id} />
        </div>

        <p className="text-text-secondary text-sm mb-4 flex-grow line-clamp-2 leading-relaxed">
          {description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          <span className="bg-border-app/40 text-text-secondary font-mono text-[11px] px-2 py-0.5 rounded-[6px] border border-border-app/60">
            {domain}
          </span>
          {technologies.map(tech => (
            <span key={tech} className="bg-border-app/20 text-text-secondary font-mono text-[11px] px-2 py-0.5 rounded-[6px]">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border-app text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <span className={`px-2 py-0.5 rounded-[6px] border text-[10px] font-bold uppercase ${difficultyColors[difficulty] || 'bg-border-app text-text-secondary border-border-app'}`}>
              {difficulty}
            </span>
            {beginnerFriendly && (
              <span className="bg-accent-bg text-accent-app border border-accent-app/20 px-2 py-0.5 rounded-[6px] text-[10px] font-bold uppercase">
                Beginner Friendly
              </span>
            )}
            {goodFirstIssue && (
              <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded-[6px] text-[10px] font-bold uppercase">
                Good First Issue
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 text-text-secondary font-medium">
            <span>★</span>
            <span>{stars.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
