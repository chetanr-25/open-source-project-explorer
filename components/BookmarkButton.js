"use client";

import useSavedProjects from '../hooks/useSavedProjects';

export default function BookmarkButton({ id }) {
  const { isSaved, toggleSaved } = useSavedProjects();
  const saved = isSaved(id);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved(id);
  };

  return (
    <button
      onClick={handleClick}
      className={`px-2.5 py-1.5 rounded-[6px] text-xs font-mono transition-all duration-150 border ${
        saved
          ? 'bg-accent-bg border-accent-app text-accent-app'
          : 'bg-transparent border-border-app text-text-secondary hover:border-text-primary hover:text-text-primary'
      }`}
    >
      {saved ? 'SAVED ✓' : 'SAVE'}
    </button>
  );
}
