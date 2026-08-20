import BookmarkButton from './BookmarkButton';

export default function ProjectDetails({ project }) {
  const { id, name, description, domain, technologies, difficulty, stars, beginnerFriendly, goodFirstIssue, githubUrl, addedAt } = project;

  const difficultyColors = {
    Beginner: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Intermediate: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Advanced: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  };

  const formattedDate = new Date(addedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="bg-slate-800/50 border border-slate-700/80 rounded-2xl p-6 md:p-8 max-w-4xl mx-auto shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-teal-400 text-xs font-semibold uppercase tracking-wider bg-teal-500/10 border border-teal-500/20 px-3 py-1 rounded-full">
            {domain}
          </span>
          <h1 className="text-3xl font-extrabold text-slate-100 mt-3">{name}</h1>
        </div>
        <div className="flex items-center gap-3">
          <BookmarkButton id={id} />
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-teal-500/10 transition-all duration-200 hover:scale-[1.02] inline-flex items-center gap-2"
          >
            <span>View on GitHub</span>
            <span>↗</span>
          </a>
        </div>
      </div>

      <p className="text-slate-300 text-base md:text-lg mb-8 leading-relaxed">
        {description}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 border-t border-slate-700/60 pt-8">
        <div>
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Technologies</h3>
          <div className="flex flex-wrap gap-2">
            {technologies.map(tech => (
              <span key={tech} className="bg-slate-700/80 text-slate-200 text-sm px-3 py-1 rounded-lg border border-slate-600/30">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Project Metadata</h3>
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center bg-slate-900/40 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-400 text-sm">Difficulty</span>
              <span className={`px-2.5 py-0.5 rounded-full border text-xs font-bold uppercase tracking-wider ${difficultyColors[difficulty]}`}>
                {difficulty}
              </span>
            </div>

            <div className="flex justify-between items-center bg-slate-900/40 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-400 text-sm">Stars</span>
              <span className="text-slate-200 font-semibold flex items-center gap-1">
                <span>⭐</span> {stars.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between items-center bg-slate-900/40 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-400 text-sm">Added On</span>
              <span className="text-slate-300 text-sm">{formattedDate}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 border-t border-slate-700/60 pt-6">
        {beginnerFriendly && (
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3.5 py-1.5 rounded-xl text-xs font-bold">
            <span>✨</span>
            <span>Beginner Friendly (Great starting point!)</span>
          </div>
        )}
        {goodFirstIssue && (
          <div className="flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 px-3.5 py-1.5 rounded-xl text-xs font-bold">
            <span>🏷️</span>
            <span>Has "Good First Issues" available</span>
          </div>
        )}
      </div>
    </div>
  );
}
