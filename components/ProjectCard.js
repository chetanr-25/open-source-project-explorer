import Link from 'next/link';
import BookmarkButton from './BookmarkButton';

export default function ProjectCard({ project }) {
  const { id, name, description, domain, technologies, difficulty, stars, beginnerFriendly, goodFirstIssue } = project;

  const difficultyColors = {
    Beginner: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Intermediate: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Advanced: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  };

  return (
    <Link href={`/projects/${id}`}>
      <div className="bg-slate-800/60 border border-slate-700/80 rounded-xl p-5 hover:border-slate-600 hover:bg-slate-800 transition-all duration-300 flex flex-col h-full group relative hover:shadow-lg hover:shadow-teal-500/5">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-lg font-semibold text-slate-100 group-hover:text-teal-400 transition-colors">
            {name}
          </h3>
          <BookmarkButton id={id} />
        </div>

        <p className="text-slate-400 text-sm mb-4 flex-grow line-clamp-2">
          {description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {technologies.map(tech => (
            <span key={tech} className="bg-slate-700/50 text-slate-300 text-xs px-2.5 py-0.5 rounded-md border border-slate-600/30">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-700/60 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${difficultyColors[difficulty] || 'bg-slate-700 text-slate-300 border-slate-600'}`}>
              {difficulty}
            </span>
            {beginnerFriendly && (
              <span className="bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                Beginner Friendly
              </span>
            )}
            {goodFirstIssue && (
              <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                Good First Issue
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 font-medium">
            <span>⭐</span>
            <span>{stars.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
