"use client";

import useSavedProjects from '../hooks/useSavedProjects';

export default function BookmarkButton({ id, compact = false }) {
  const { isSaved, toggleSaved } = useSavedProjects();
  const saved = isSaved(id);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved(id);
  };

  if (compact) {
    return (
      <button
        onClick={handleClick}
        title={saved ? 'Remove bookmark' : 'Bookmark project'}
        className={`p-1.5 rounded-[4px] text-xs transition-all ${
          saved
            ? 'text-accent-app'
            : 'text-text-muted hover:text-text-secondary'
        }`}
      >
        {saved ? '★' : '☆'}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      title={saved ? 'Remove bookmark' : 'Bookmark project'}
      className={`flex-shrink-0 flex items-center gap-1.5 px-2 py-1 rounded-[4px] text-[10px] font-mono font-bold transition-all border ${
        saved
          ? 'bg-accent-bg border-accent-app/30 text-accent-app hover:bg-accent-bg/60'
          : 'bg-transparent border-border-app text-text-muted hover:border-text-muted hover:text-text-secondary'
      }`}
    >
      <span className={`transition-transform ${saved ? 'scale-110' : ''}`}>
        {saved ? '★' : '☆'}
      </span>
      {saved ? 'SAVED' : 'SAVE'}
    </button>
  );
}
