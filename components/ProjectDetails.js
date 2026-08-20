import BookmarkButton from './BookmarkButton';

export default function ProjectDetails({ project }) {
  const { id, name, description, domain, technologies, difficulty, stars, beginnerFriendly, goodFirstIssue, githubUrl, addedAt } = project;

  const difficultyColors = {
    Beginner: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    Intermediate: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    Advanced: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
  };

  const formattedDate = new Date(addedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="bg-surface-app border border-border-app rounded-[6px] p-6 md:p-8 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-accent-app text-[10px] font-bold uppercase tracking-wider bg-accent-bg border border-accent-app/20 px-2.5 py-1 rounded-[6px] font-mono">
            {domain.toUpperCase()}
          </span>
          <h1 className="text-xl font-bold text-text-primary mt-3 tracking-tight font-mono">{name}</h1>
        </div>
        <div className="flex items-center gap-3">
          <BookmarkButton id={id} />
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-text-primary text-bg-app hover:bg-text-primary/95 text-xs font-mono font-bold rounded-[6px] transition-all duration-150 inline-flex items-center gap-1.5"
          >
            <span>VIEW ON GITHUB</span>
            <span>↗</span>
          </a>
        </div>
      </div>

      <p className="text-text-secondary text-sm md:text-base mb-8 leading-relaxed">
        {description}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 border-t border-border-app pt-8">
        <div>
          <h3 className="text-xs font-bold text-text-secondary font-mono uppercase tracking-wider mb-3">Technologies</h3>
          <div className="flex flex-wrap gap-1.5">
            {technologies.map(tech => (
              <span key={tech} className="bg-border-app/20 text-text-secondary font-mono text-[11px] px-2.5 py-1 rounded-[6px]">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-text-secondary font-mono uppercase tracking-wider mb-3">Repository Metadata</h3>
          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between items-center bg-background p-3 rounded-[6px] border border-border-app">
              <span className="text-text-secondary text-xs font-mono">DIFFICULTY</span>
              <span className={`px-2 py-0.5 rounded-[6px] border text-[10px] font-bold uppercase ${difficultyColors[difficulty]}`}>
                {difficulty}
              </span>
            </div>

            <div className="flex justify-between items-center bg-background p-3 rounded-[6px] border border-border-app">
              <span className="text-text-secondary text-xs font-mono">STARS</span>
              <span className="text-text-primary font-mono text-xs font-bold flex items-center gap-1">
                <span>★</span> {stars.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between items-center bg-background p-3 rounded-[6px] border border-border-app">
              <span className="text-text-secondary text-xs font-mono">ADDED_DATE</span>
              <span className="text-text-primary font-mono text-xs font-bold">{formattedDate.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5 border-t border-border-app pt-6 font-mono">
        {beginnerFriendly && (
          <div className="flex items-center gap-2 bg-emerald-500/5 border border-emerald-500/10 text-emerald-500 px-3 py-1.5 rounded-[6px] text-[10px] font-bold uppercase">
            <span className="font-mono">▸</span>
            <span>Beginner Friendly</span>
          </div>
        )}
        {goodFirstIssue && (
          <div className="flex items-center gap-2 bg-purple-500/5 border border-purple-500/10 text-purple-400 px-3 py-1.5 rounded-[6px] text-[10px] font-bold uppercase">
            <span className="font-mono">#</span>
            <span>Good First Issues Available</span>
          </div>
        )}
      </div>
    </div>
  );
}
